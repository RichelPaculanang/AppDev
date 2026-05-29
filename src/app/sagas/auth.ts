import { call, put, takeEvery, CallEffect, PutEffect } from 'redux-saga/effects';
import type { AnyAction } from 'redux';
import { authLogin, authRegister } from '../api/auth';

import {
  USER_LOGIN,
  USER_LOGIN_COMPLETED,
  USER_LOGIN_ERROR,
  USER_LOGIN_REQUEST,
  USER_REGISTER,
  USER_REGISTER_COMPLETED,
  USER_REGISTER_ERROR,
  USER_REGISTER_REQUEST,
} from '../actions';

// Action types
interface UserLoginAction {
  type: typeof USER_LOGIN;
  payload: LoginPayload;
}

interface UserRegisterAction {
  type: typeof USER_REGISTER;
  payload: RegisterPayload;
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

interface AuthResponse {
  success: boolean;
  message?: string;
  data?: any;
}

// Generator return types
type UserLoginEffect = Generator<CallEffect | PutEffect<AnyAction>, void, AuthResponse>;
type UserRegisterEffect = Generator<CallEffect | PutEffect<AnyAction>, void, AuthResponse>;

export function* userLoginAsync(action: UserLoginAction): UserLoginEffect {
  yield put({ type: USER_LOGIN_REQUEST });
  try {
    const response = yield call(authLogin, action.payload);
    console.log('LOGIN RESPONSE:', response);
    yield put({ type: USER_LOGIN_COMPLETED, payload: response });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Login failed';
    yield put({ type: USER_LOGIN_ERROR, payload: errorMessage });
  }
}

export function* userRegisterAsync(action: UserRegisterAction): UserRegisterEffect {
  yield put({ type: USER_REGISTER_REQUEST });
  try {
    const response = yield call(authRegister, action.payload);
    yield put({ type: USER_REGISTER_COMPLETED, payload: response });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Registration failed';
    yield put({ type: USER_REGISTER_ERROR, payload: errorMessage });
  }
}

export function* userLogin() {
  yield takeEvery(USER_LOGIN, userLoginAsync);
}

export function* watchUserRegister() {
  yield takeEvery(USER_REGISTER, userRegisterAsync);
}