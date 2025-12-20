/**
 * Settings state for the Pomodoro timer configuration.
 */
export interface Settings {
    /** Work duration in minutes. Default: 25 */
    workMinutes: number;

    /** Break duration in minutes. Default: 5 */
    breakMinutes: number;

    /** Whether settings are locked (e.g., timer is running). Default: false */
    isLocked: boolean;
}

/**
 * Default settings values.
 */
export const DEFAULT_SETTINGS: Readonly<Settings> = {
    workMinutes: 25,
    breakMinutes: 5,
    isLocked: false,
};
