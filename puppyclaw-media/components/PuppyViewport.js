/**
 * PuppyViewport.js
 * Manages the dedicated media center for the Puppyclaw dashboard.
 */
export default class PuppyViewport {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.initLayout();
    }

    initLayout() {
        this.container.innerHTML = `
            <div class="puppy-media-center-dock">
                <!-- 2D Dalmatian Avatar -->
                <div id="puppy-avatar" class="dalmation-sprite puppy-idle"></div>
                
                <!-- Pretext Interactive Layer -->
                <div id="pretext-playground"></div>
                
                <div class="status-overlay">
                    <span id="puppy-status">Puppy is watching...</span>
                </div>
            </div>
        `;
        console.log("PuppyViewport initialized.");
    }

    // Helper to update the text status displayed in the dock
    setStatus(message) {
        const statusEl = document.getElementById('puppy-status');
        if (statusEl) statusEl.innerText = message;
    }
}
