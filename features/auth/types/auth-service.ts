import type { User } from "./user";

export interface AuthService {
  login(email: string, password: string): Promise<{ user: User; token: string }>
  logout(): Promise<boolean>
  getCurrentUser(token: string): Promise<User>
}
