import { applyMiddleware, combineReducers, createStore as createReduxStore, Store, AnyAction } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { all, AllEffect, CallEffect } from 'redux-saga/effects';

import auth from '../reducers/auth';
import { userLogin, watchUserRegister } from './auth';
import type { AuthState } from '../reducers/auth';

// Root state type
type RootState = {
  auth: AuthState;
};

const sagaMiddleware = createSagaMiddleware();

// Combine Reducers
const rootReducer = combineReducers({
  auth,
});

export interface StoreWithSaga {
  store: Store<RootState, AnyAction>;
}

export default function createStore(): StoreWithSaga {
  const store = createReduxStore(rootReducer, applyMiddleware(sagaMiddleware)) as Store<RootState, AnyAction>;
  sagaMiddleware.run(rootSaga);
  return { store };
}

export function* rootSaga() {
  yield all([userLogin(), watchUserRegister()]);
}
