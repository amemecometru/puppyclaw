/**
 * SpriteController.js
 * Controls 2D Dalmatian animations and behavioral transitions.
 */
export default class SpriteController {
    constructor(puppyElementId) {
        this.puppy = document.getElementById(puppyElementId);
        this.currentMood = 'idle';
    }

    /**
     * Updates the Dalmatian's animation state.
     * @param {string} state - The animation class (e.g., 'puppy-pounce', 'puppy-sniff')
     */
    setAnimation(state) {
        // Remove existing state classes
        this.puppy.classList.remove('puppy-idle', 'puppy-pounce', 'puppy-startle', 'puppy-sniff', 'puppy-wag');
        
        // Apply the new animation class defined in your CSS spritesheet rules
        this.puppy.classList.add(state);
        this.currentMood = state;
    }

    /**
     * Physics-based interaction: Tilts the puppy toward coordinates (sniffing cursor).
     */
    sniffCursor(x, y) {
        if (this.currentMood !== 'puppy-sniff') {
            this.setAnimation('puppy-sniff');
        }

        const rect = this.puppy.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        // Subtle rotation toward mouse movement
        const angle = Math.min(Math.max((x - centerX) / 20, -15), 15);
        
        this.puppy.style.transform = `rotate(${angle}deg)`;
    }

    /**
     * Automatic cooldown to return puppy to idle.
     */
    resetToIdle(delay = 2000) {
        setTimeout(() => {
            this.setAnimation('puppy-idle');
            this.puppy.style.transform = `rotate(0deg)`;
        }, delay);
    }
}
