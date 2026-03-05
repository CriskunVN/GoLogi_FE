
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => void;
  register:(fullName: string , email: string, password: string) => void;
  logout: () => void;
  checkAuth: () => void;
}