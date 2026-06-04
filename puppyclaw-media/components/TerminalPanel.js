// puppyclaw-media/components/TerminalPanel.js
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import { dispatchIdeEvent } from '../services/ideEventListener.js';

export function initializeTerminal(containerId, socketUrl) {
    const term = new Terminal({
        theme: { background: '#0c0c0c', foreground: '#f8f8f2' },
        fontFamily: 'Fira Code, monospace',
        fontSize: 12,
        cursorBlink: true
    });
    
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(document.getElementById(containerId));
    fitAddon.fit();

    // Establish a WebSocket connection to the host machine terminal shell
    const ws = new WebSocket(socketUrl);

    // Stream system command lines directly into xterm
    ws.onmessage = (event) => {
        const rawOutput = event.data;
        term.write(rawOutput);

        // Detect specific ecosystem events to spawn critters or allies
        if (rawOutput.includes('npm install') || rawOutput.includes('pip install')) {
            dispatchIdeEvent('INSTALLATION_STARTED', { module: 'fetching_dependencies' });
        } else if (rawOutput.includes('ERR!') || rawOutput.includes('failed')) {
            dispatchIdeEvent('TERMINAL_ERROR', { errorText: rawOutput });
        } else if (rawOutput.includes('compiled successfully') || rawOutput.includes('Done in')) {
            dispatchIdeEvent('BUILD_SUCCESS', {});
        }
    };

    // Forward local user keystrokes into the host machine process
    term.onData((data) => {
        ws.send(data);
    });

    return term;
}
