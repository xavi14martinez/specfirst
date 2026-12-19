
import { describe, expect, it } from "vitest";
import { SettingsHandler } from "../../src/settings/settings.handler.js";
import { SettingsService } from "../../src/settings/settings.service.js";

describe("SettingsHandler", () => {
  it("returns the preferences associated with a user", async () => {
    const settingsService = new SettingsService();
    const settingsHandler = new SettingsHandler(settingsService);

    await settingsService.savePreferences("user-123", {
      theme: "dark",
      emailNotifications: false
    });

    const response = await settingsHandler.getSettings("user-123");

    expect(response).toEqual({
      userId: "user-123",
      preferences: {
        theme: "dark",
        emailNotifications: false
      }
    });
  });

  it("returns the correct user identifier", async () => {
    const settingsService = new SettingsService();
    const settingsHandler = new SettingsHandler(settingsService);

    await settingsService.savePreferences("user-456", {
      theme: "light",
      emailNotifications: true
    });

    const response = await settingsHandler.getSettings("user-456");

    expect(response.userId).toBe("user-456");
  });

  it("returns default preferences when none are stored", async () => {
    const settingsService = new SettingsService();
    const settingsHandler = new SettingsHandler(settingsService);

    const response = await settingsHandler.getSettings("user-789");

    expect(response.userId).toBe("user-789");
    expect(response.preferences).not.toBeNull();
    expect(response.preferences).toEqual({
      theme: "system",
      emailNotifications: true
    });
  });
});
