/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'super_admin' | 'basic_user' | 'pro_admin' | 'enterprise_admin';

export interface AuthState {
  isAuthenticated: boolean;
  user: {
    name: string;
    role: UserRole | '';
  };
}

class AuthService {
  private key = 'editplussign_auth_state';
  private state: AuthState = this.loadState();

  private loadState(): AuthState {
    const saved = localStorage.getItem(this.key);
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      isAuthenticated: false,
      user: {
        name: '',
        role: ''
      }
    };
  }

  private saveState() {
    localStorage.setItem(this.key, JSON.stringify(this.state));
  }

  login(role: UserRole, name: string = 'ashwadha') {
    this.state = {
      isAuthenticated: true,
      user: {
        name,
        role
      }
    };
    this.saveState();
  }

  logout() {
    this.state = {
      isAuthenticated: false,
      user: {
        name: '',
        role: ''
      }
    };
    localStorage.removeItem(this.key);
  }

  isAuthenticated(): boolean {
    return this.state.isAuthenticated;
  }

  getRole(): UserRole | '' {
    return this.state.user.role;
  }

  getUser() {
    return this.state.user;
  }
}

export const authService = new AuthService();
