<script lang="ts">
    import { gameState } from "$lib/services/GameState.svelte";
    import { startSpawningPlanes, stopSpawningPlanes } from "$lib/utils/spawnUtils/Spawn";
    import { PHASES, PHASE_NAMES } from "$lib/types";

    function getPhaseName(phase: PHASES | null): string {
        if (phase === null) return "Departed";
        return PHASE_NAMES[phase];
    }
</script>

<button onclick={startSpawningPlanes}>Start</button>
<button onclick={stopSpawningPlanes}>Stop</button>
<div>
    <h2>Active Planes: {gameState.planeCount}</h2>

    {#each gameState.planes as plane}
        <div>
            <strong>Plane {plane.id}</strong>
            <p>Phase: {getPhaseName(plane.phase)}</p>
            {#if plane.assignedTerminal}
                <p>Terminal: {plane.assignedTerminal}</p>
            {/if}
        </div>
    {/each}
</div>
