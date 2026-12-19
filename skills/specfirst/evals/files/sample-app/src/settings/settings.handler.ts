
import { SettingsService } from "./settings.service.js";
import type { SettingsResponse } from "./settings.types.js";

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
   * BUG: This implementation assumes that the settings provider always
   * returns preferences. If it returns null, accessing its properties
   * causes a runtime TypeError.
   */
  async getSettings(userId: string): Promise<SettingsResponse> {
    const preferences = await this.settingsService.getPreferences(userId);

    return {
      userId,
      preferences: {
        theme: preferences!.theme,
        emailNotifications: preferences!.emailNotifications
      }
    };
  }
}
