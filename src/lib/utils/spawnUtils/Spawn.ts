import { gameState } from "$lib/services/GameState.svelte";
import { Plane } from "$lib/entities/Plane.svelte";
import { updatePlanePhases } from "../airportUtils/PlaneManager.svelte";

const MAX_PLANES = 10;
let spawnIntervalId: ReturnType<typeof setInterval> | null = null;

export function startSpawningPlanes(): void {
    if(spawnIntervalId !== null) {
        clearInterval(spawnIntervalId);
    }

    spawnIntervalId = setInterval(() => {
        checkSpace();
        updatePlanePhases();
    }, 3000);
}

export function stopSpawningPlanes(): void {
    if (spawnIntervalId !== null){
        clearInterval(spawnIntervalId);
        spawnIntervalId = null;
    }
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
