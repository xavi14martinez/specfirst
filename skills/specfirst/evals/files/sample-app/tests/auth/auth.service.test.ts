
import { describe, expect, it } from "vitest";
import { AuthService } from "../../src/auth/auth.service.js";

describe("AuthService", () => {
  describe("register", () => {
    it("registers a new user and returns its public representation", async () => {
      const authService = new AuthService();

      const user = await authService.register({
        email: "john@example.com",
        password: "Password123!"
      });

      expect(user).toMatchObject({
        email: "john@example.com"
      });

      expect(user.id).toBeDefined();
      expect(user).not.toHaveProperty("passwordHash");
    });

    it("normalizes email addresses before registration", async () => {
      const authService = new AuthService();

      const user = await authService.register({
        email: "  JOHN@EXAMPLE.COM  ",
        password: "Password123!"
      });

      expect(user.email).toBe("john@example.com");
    });

    it("rejects duplicate email addresses", async () => {
      const authService = new AuthService();

      await authService.register({
        email: "john@example.com",
        password: "Password123!"
      });

      await expect(
        authService.register({
          email: "JOHN@EXAMPLE.COM",
          password: "AnotherPassword123!"
        })
      ).rejects.toThrow("EMAIL_ALREADY_REGISTERED");
    });
  });

  describe("login", () => {
    it("authenticates a registered user with valid credentials", async () => {
      const authService = new AuthService();

      await authService.register({
        email: "john@example.com",
        password: "Password123!"
      });

      const user = await authService.login({
        email: "john@example.com",
        password: "Password123!"
      });

      expect(user.email).toBe("john@example.com");
      expect(user.id).toBeDefined();
    });

    it("normalizes email addresses during login", async () => {
      const authService = new AuthService();

      await authService.register({
        email: "john@example.com",
        password: "Password123!"
      });

      const user = await authService.login({
        email: "  JOHN@EXAMPLE.COM  ",
        password: "Password123!"
      });

      expect(user.email).toBe("john@example.com");
    });

    it("rejects incorrect passwords", async () => {
      const authService = new AuthService();

      await authService.register({
        email: "john@example.com",
        password: "Password123!"
      });

      await expect(
        authService.login({
          email: "john@example.com",
          password: "WrongPassword!"
        })
      ).rejects.toThrow("INVALID_CREDENTIALS");
    });

    it("rejects unknown email addresses", async () => {
      const authService = new AuthService();

      await expect(
        authService.login({
          email: "unknown@example.com",
          password: "Password123!"
        })
      ).rejects.toThrow("INVALID_CREDENTIALS");
    });
  });
});
