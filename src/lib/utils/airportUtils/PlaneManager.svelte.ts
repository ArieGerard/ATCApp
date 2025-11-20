import { gameState } from "$lib/services/GameState.svelte";
import { Plane } from "$lib/entities/Plane.svelte";

export function updatePlanePhases(): void {
    const now = Date.now();
    const planes = gameState.planes;
    
    // Loop backwards to safely remove items
    for (let i = planes.length - 1; i >= 0; i--) {
        const plane = planes[i];
        
        // Remove departed planes
        if (plane.isDeparted()) {
            gameState.removePlane(plane.id);
            continue;
        }
        
        // Advance phase if time has elapsed
        if (plane.shouldAdvance(now)) {
            plane.advancePhase();
        }
    }
}