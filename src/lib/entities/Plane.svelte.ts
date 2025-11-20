import { PHASES, PHASE_DURATION } from "$lib/types";

// Phase transition map - cleaner than switch statement
const PHASE_TRANSITIONS: Record<PHASES, PHASES | null> = {
    [PHASES.ARRIVING]: PHASES.TO_TERMINAL,
    [PHASES.TO_TERMINAL]: PHASES.UNLOADING,
    [PHASES.UNLOADING]: PHASES.SERVICING,
    [PHASES.SERVICING]: PHASES.TAKING_OFF,
    [PHASES.TAKING_OFF]: null
};

export class Plane {
    id: number; 
    phase: PHASES | null;
    assignedTerminal: number | null;
    phaseStartTime: number;

    constructor(id: number) {
        this.id = id;
        this.phase = PHASES.ARRIVING;
        this.assignedTerminal = null;
        this.phaseStartTime = Date.now();
    }

    // Encapsulated phase advancement logic
    advancePhase(): void {
        if (this.phase === null) return;
        
        const nextPhase = PHASE_TRANSITIONS[this.phase];
        this.phase = nextPhase;
        this.phaseStartTime = Date.now();
        
        if (nextPhase === null) {
            console.log(`Plane ${this.id}: Departed!`);
        } else {
            console.log(`Plane ${this.id}: Advanced to phase ${nextPhase}`);
        }
    }

    shouldAdvance(now: number): boolean {
        if (this.phase === null) return false; 
        const duration = PHASE_DURATION[this.phase];
        return (now - this.phaseStartTime) >= duration;
    }

    isDeparted(): boolean {
        return this.phase === null;
    }
}