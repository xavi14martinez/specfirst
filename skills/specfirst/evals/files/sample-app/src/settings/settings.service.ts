
import type { UserPreferences } from "./settings.types.js";

/**
 * Provides access to user preferences.
 *
 * This implementation simulates an external settings provider and keeps
 * the evaluation fixture independent of databases and external services.
 */
export class SettingsService {
  private readonly preferences = new Map<string, UserPreferences>();

  /**
   * Retrieves the preferences associated with a user.
   *
   * A null result simulates an account without stored preferences or an
   * upstream provider that has no preferences available.
   *
   * @returns The user's preferences, or null when none are available.
   */
  async getPreferences(
    userId: string
  ): Promise<UserPreferences | null> {
    return this.preferences.get(userId) ?? null;
  }

  /**
   * Stores preferences for a user.
   */
  async savePreferences(
    userId: string,
    preferences: UserPreferences
  ): Promise<void> {
    this.preferences.set(userId, preferences);
  }
}
