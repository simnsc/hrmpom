/**
 * Settings state for the Pomodoro timer configuration.
 */
export interface Settings {
    /** Work duration in minutes. Default: 25 */
    workMinutes: number;

    /** Break duration in minutes. Default: 5 */
    breakMinutes: number;

    /** Long break duration in minutes. Default: 15 */
    longBreakMinutes: number;
}

/**
 * Default settings values.
 */
export const DEFAULT_SETTINGS: Readonly<Settings> = {
    workMinutes: 25,
    breakMinutes: 5,
    longBreakMinutes: 15,
};
