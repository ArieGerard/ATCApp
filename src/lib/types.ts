export enum PHASES {
    ARRIVING = 0,
    TO_TERMINAL = 1,
    UNLOADING = 2,
    SERVICING = 3,
    TAKING_OFF = 4
}

export interface Plane {
    id: number;
    phase: PHASES | null;
    assignedTerminal: number | null;
    phaseStartTime: number;
}

export interface Terminal {
    id: number;
    occupied: boolean; 
}

export interface Runway {
    id: number;
    occupied: boolean;
}


// Adds a record dependency relationship enforced by types. 
export type PhaseDurationMap = Record<PHASES, number>;

// Phase duration that uses the PhaseDurationMap that is dependent on the 
// Phases enum that will catch any errors in case im a dumbass
export const PHASE_DURATION: PhaseDurationMap = {
    [PHASES.ARRIVING]: 5000,
    [PHASES.TO_TERMINAL]: 3000,
    [PHASES.UNLOADING]: 4000,
    [PHASES.SERVICING]: 6000,
    [PHASES.TAKING_OFF]: 4000
};

export type PhaseNameMap = Record<PHASES, string>;

export const PHASE_NAMES: PhaseNameMap = {
    [PHASES.ARRIVING]: "Arriving",
    [PHASES.TO_TERMINAL]: "Going to Terminal",
    [PHASES.UNLOADING]: "Unloading",
    [PHASES.SERVICING]: "Refueling",
    [PHASES.TAKING_OFF]: "Taking Off"
}