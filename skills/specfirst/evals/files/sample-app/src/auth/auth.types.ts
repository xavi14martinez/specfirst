
/**
 * Internal user representation.
 *
 * The password hash is only stored internally and must never be exposed
 * through API responses.
 */
export interface User {
    id: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
  }
  
  /**
   * Data required to create a new user account.
   */
  export interface RegisterInput {
    email: string;
    password: string;
  }
  
  /**
   * Credentials required to authenticate an existing user.
   */
  export interface LoginInput {
    email: string;
    password: string;
  }
  
  /**
   * Public representation of an authenticated user.
   *
   * Sensitive information such as password hashes is intentionally excluded.
   */
  export interface AuthenticatedUser {
    id: string;
    email: string;
  }
  