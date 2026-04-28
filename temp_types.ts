// Type definitions
interface AuthState {
  data: any | null;
  isLoading: boolean;
  isError: boolean;
  registerMessage: string | null;
}

interface AuthAction {
  type: string;
  payload?: any;
}
