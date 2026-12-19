
/**
 * Available visual themes for the application.
 */
export type Theme = "light" | "dark" | "system";

/**
 * User preferences stored by the application.
 */
export interface UserPreferences {
  theme: Theme;
  emailNotifications: boolean;
}

/**
 * Public response returned by the settings API.
 */
export interface SettingsResponse {
  userId: string;
  preferences: UserPreferences;
}

/**
 * Default preferences used when no preferences are available.
 */
export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: "system",
  emailNotifications: true
};
