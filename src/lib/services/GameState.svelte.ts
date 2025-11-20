import { Plane } from "$lib/entities/Plane.svelte";
import type { Terminal, Runway } from "$lib/types";

class GameState {
    private _planes = $state<Plane[]>([]);
    private _terminals = $state<Terminal[]>([
        {id: 1, occupied: false},
        {id: 2, occupied: false},
        {id: 3, occupied: false},
        {id: 4, occupied: false},
        {id: 5, occupied: false},
    ]);
    private _runways = $state<Runway[]>([
        {id: 1, occupied: false},
        {id: 2, occupied: false}
    ]);

    // Read-only getters (reactive with runes)
    get planes() { return this._planes; }
    get terminals() { return this._terminals; }
    get runways() { return this._runways; }
    get planeCount() { return this._planes.length; }

    // Controlled mutations
    addPlane(plane: Plane): void {
        this._planes.push(plane);
    }

    removePlane(id: number): void {
        const index = this._planes.findIndex(p => p.id === id);
        if (index !== -1) {
            this._planes.splice(index, 1);
        }
    }

    getPlane(id: number): Plane | undefined {
        return this._planes.find(p => p.id === id);
    }
}

// Export singleton instance
export const gameState = new GameState();