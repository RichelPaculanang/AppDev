import {
  USER_LOGIN,
  USER_LOGIN_COMPLETED,
  USER_LOGIN_ERROR,
  USER_LOGIN_REQUEST,
  USER_LOGIN_RESET,
  USER_REGISTER,
  USER_REGISTER_COMPLETED,
  USER_REGISTER_ERROR,
  USER_REGISTER_REQUEST,
  USER_REGISTER_RESET,
  SHOP_FETCH,
  SHOP_FETCH_REQUEST,
  SHOP_FETCH_COMPLETED,
  SHOP_FETCH_ERROR,
  SHOP_FETCH_RESET,
} from '../actions';

// Type definitions
export interface AuthState {
  data: any | null;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  registerMessage: string | null;
  shopData?: any[] | null;
  shopIsLoading?: boolean;
  shopIsError?: boolean;
}

interface AuthAction {
  type: string;
  payload?: any;
}

interface LoginPayload {
  username: string;
  password: string;
}

interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

const INITIAL_STATE: AuthState = {
  data: null,
  isLoading: false,
  isError: false,
  errorMessage: null,
  registerMessage: null,
  shopData: null,
  shopIsLoading: false,
  shopIsError: false,
};

export default function auth(state: AuthState = INITIAL_STATE, action: AuthAction): AuthState {
  console.log(action.type);
  switch (action.type) {
    case USER_LOGIN_REQUEST:
      return {
        ...state,
        data: null,
        isLoading: true,
        isError: false,
        errorMessage: null,
      };

    case USER_LOGIN_COMPLETED:
      const loginData = action.payload?.data ?? action.payload;
      console.log('[Auth Reducer] USER_LOGIN_COMPLETED - payload:', action.payload);
      console.log('[Auth Reducer] USER_LOGIN_COMPLETED - extracted data:', loginData);
      console.log('[Auth Reducer] USER_LOGIN_COMPLETED - token:', loginData?.token);
      return {
        ...state,
        data: loginData,
        isLoading: false,
        isError: false,
        errorMessage: null,
      };

    case USER_LOGIN_ERROR:
      return {
        ...state,
        isLoading: false,
        isError: true,
        errorMessage: action.payload || 'Login failed',
      };

    case USER_LOGIN_RESET:
      return INITIAL_STATE;

    case USER_REGISTER_REQUEST:
      return {
        ...state,
        isLoading: true,
        isError: false,
        registerMessage: null,
      };

    case USER_REGISTER_COMPLETED:
      return {
        ...state,
        isLoading: false,
        isError: false,
        registerMessage: action.payload?.message || 'Registration successful!',
      };

    case USER_REGISTER_ERROR:
      return {
        ...state,
        isLoading: false,
        isError: true,
        registerMessage: action.payload,
      };

    case USER_REGISTER_RESET:
      return INITIAL_STATE;

    case SHOP_FETCH_REQUEST:
      return {
        ...state,
        shopIsLoading: true,
        shopIsError: false,
        shopData: null,
      };

    case SHOP_FETCH_COMPLETED:
      return {
        ...state,
        shopIsLoading: false,
        shopIsError: false,
        shopData: action.payload ?? null,
      };

    case SHOP_FETCH_ERROR:
      return {
        ...state,
        shopIsLoading: false,
        shopIsError: true,
      };

    case SHOP_FETCH_RESET:
      return {
        ...state,
        shopData: null,
        shopIsLoading: false,
        shopIsError: false,
      };

    default:
      return state;
  }
}

export const userLogin = (payload: LoginPayload) => ({
  type: USER_LOGIN,
  payload,
});

export const userRegister = (payload: RegisterPayload) => ({
  type: USER_REGISTER,
  payload,
});

export const resetLogin = () => ({
  type: USER_LOGIN_RESET
});

export const resetRegister = () => ({
  type: USER_REGISTER_RESET
});

export const fetchShop = () => ({
  type: SHOP_FETCH,
});
