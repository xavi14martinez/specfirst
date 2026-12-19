
import type {
    AuthenticatedUser,
    LoginInput,
    RegisterInput,
    User
  } from "./auth.types.js";
  
  /**
   * Handles user registration and email/password authentication.
   *
   * This service uses an in-memory collection to keep the evaluation fixture
   * independent of external databases and infrastructure.
   */
  export class AuthService {
    private readonly users = new Map<string, User>();
  
    /**
     * Registers a new user.
     *
     * Email addresses are normalized before checking for duplicates and
     * storing the account.
     *
     * @throws EMAIL_ALREADY_REGISTERED when the email is already in use.
     */
    async register(input: RegisterInput): Promise<AuthenticatedUser> {
      const email = input.email.trim().toLowerCase();
  
      if (this.findByEmail(email)) {
        throw new Error("EMAIL_ALREADY_REGISTERED");
      }
  
      const user: User = {
        id: crypto.randomUUID(),
        email,
        passwordHash: await this.hashPassword(input.password),
        createdAt: new Date()
      };
  
      this.users.set(user.id, user);
  
      return this.toAuthenticatedUser(user);
    }
  
    /**
     * Authenticates a user using email and password.
     *
     * The same error is returned for unknown users and incorrect passwords
     * to avoid revealing whether an email address is registered.
     *
     * @throws INVALID_CREDENTIALS when authentication fails.
     */
    async login(input: LoginInput): Promise<AuthenticatedUser> {
      const email = input.email.trim().toLowerCase();
      const user = this.findByEmail(email);
  
      if (!user || !(await this.verifyPassword(input.password, user.passwordHash))) {
        throw new Error("INVALID_CREDENTIALS");
      }
  
      return this.toAuthenticatedUser(user);
    }
  
    /**
     * Finds a user by their normalized email address.
     *
     * @returns The matching user, or undefined when no account exists.
     */
    private findByEmail(email: string): User | undefined {
      return [...this.users.values()].find((user) => user.email === email);
    }
  
    /**
     * Produces a password hash.
     *
     * This is intentionally a simplified placeholder for evaluation purposes.
     * A production implementation must use a secure password hashing algorithm
     * such as Argon2id or bcrypt with appropriate parameters.
     */
    private async hashPassword(password: string): Promise<string> {
      return `hashed:${password}`;
    }
  
    /**
     * Verifies a password against its stored hash.
     *
     * This implementation mirrors the simplified placeholder used by
     * hashPassword and must not be considered production-ready.
     */
    private async verifyPassword(
      password: string,
      passwordHash: string
    ): Promise<boolean> {
      return passwordHash === `hashed:${password}`;
    }
  
    /**
     * Converts an internal user into the public authenticated-user model.
     *
     * This prevents internal fields, including password hashes, from leaking
     * into API responses.
     */
    private toAuthenticatedUser(user: User): AuthenticatedUser {
      return {
        id: user.id,
        email: user.email
      };
    }
  }
  