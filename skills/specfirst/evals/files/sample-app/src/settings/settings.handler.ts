
import { SettingsService } from "./settings.service.js";
import {
  DEFAULT_PREFERENCES,
  type SettingsResponse
} from "./settings.types.js";

/**
 * Handles settings-related application operations.
 *
 * It coordinates the settings service and prepares the public API response.
 */
export class SettingsHandler {
  constructor(
    private readonly settingsService: SettingsService
  ) {}

  /**
   * Retrieves the settings associated with a user.
   *
   * When the settings provider has no stored preferences, the response
   * uses DEFAULT_PREFERENCES so the API always returns a complete object.
   */
  async getSettings(userId: string): Promise<SettingsResponse> {
    const storedPreferences =
      await this.settingsService.getPreferences(userId);
    const preferences = storedPreferences ?? DEFAULT_PREFERENCES;

    return {
      userId,
      preferences: {
        theme: preferences.theme,
        emailNotifications: preferences.emailNotifications
      }
    };
  }
}
