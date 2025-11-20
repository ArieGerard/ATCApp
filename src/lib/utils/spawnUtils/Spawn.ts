import { gameState } from "$lib/services/GameState.svelte";
import { Plane } from "$lib/entities/Plane.svelte";
import { updatePlanePhases } from "../airportUtils/PlaneManager.svelte";

const MAX_PLANES = 10;

export function startSpawningPlanes(): void {
    setInterval(() => {
        checkSpace();
        updatePlanePhases();
    }, 3000);
}

function checkSpace(): void {
    if (gameState.planeCount >= MAX_PLANES) {
        console.log("Airspace full");
        return;
    }

    console.log("Spawned plane");
    const newPlane = new Plane(Date.now());
    gameState.addPlane(newPlane);
}
