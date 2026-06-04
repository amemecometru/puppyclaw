// puppyclaw-media/services/ideEventListener.js
import { getPuppyReaction } from './aiStudioClient.js';
import { updatePuppyUI } from '../components/SpriteController.js';
import { spawnPretextAsset } from '../components/PretextEngine.js';

export async function dispatchIdeEvent(eventType, payload) {
    // Immediate, non-blocking evaluation for layout adjustments
    if (eventType === 'CURSOR_MOVED') {
        // Fast UI path: Calculate glance angles without hitting the AI API
        const rotationAngle = Math.min(Math.max((payload.line * 0.5), -15), 15);
        document.getElementById('puppy-avatar').style.transform = `rotate(${rotationAngle}deg)`;
        return;
    }

    // Heavy async pipeline for complex behavioral state changes
    console.log(`[Puppyclaw System Event]: ${eventType}`, payload);
    
    // Call out to Google AI Studio client configuration
    const reactionConfig = await getPuppyReaction({ event: eventType, data: payload });
    
    // Core render cycle orchestration
    if (reactionConfig.target_asset_group !== 'none') {
        spawnPretextAsset(
            reactionConfig.pretext_string, 
            reactionConfig.critter_css_class
        );
    }
    
    updatePuppyUI(reactionConfig.dalmatian_css_class);
}
