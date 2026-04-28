import { applyMiddleware, combineReducers, createStore, Store, AnyAction } from 'redux';
import { persistReducer, persistStore, PersistConfig } from 'redux-persist';
import createSagaMiddleware from 'redux-saga';

// Fix 1: Import AuthState as a type only
import auth from '../reducers/auth';
import type { AuthState } from '../reducers/auth';

// Persist config types
const authPersistConfig: PersistConfig<AuthState> = {
  key: 'auth',
  storage: {
    getItem: async () => null,
    setItem: async () => null,
    removeItem: async () => null,
  } as any,
  whitelist: [],
};

const rootPersistConfig: PersistConfig<RootState> = {
  key: 'root',
  storage: {
    getItem: async () => null,
    setItem: async () => null,
    removeItem: async () => null,
  } as any,
  whitelist: [],
};

// Root state type
export interface RootState {
  auth: AuthState;
}

// Combine Reducers
const rootReducer = combineReducers<RootState>({
  auth: persistReducer(authPersistConfig, auth) as any,
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

export interface StoreWithPersistor {
  store: Store<RootState, AnyAction>;
  persistor: any;
  runSaga: ReturnType<typeof createSagaMiddleware>['run'];
}

export default function configureStore(): StoreWithPersistor {
  const sagaMiddleware = createSagaMiddleware();
  const store = createStore(persistedReducer, applyMiddleware(sagaMiddleware)) as Store<RootState, AnyAction>;
  const persistor = persistStore(store);
  const runSaga = sagaMiddleware.run;

  return { store, persistor, runSaga };
}