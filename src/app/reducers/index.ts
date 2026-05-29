import { applyMiddleware, combineReducers, createStore, Store, AnyAction, Reducer } from 'redux';
import { persistReducer, persistStore, PersistConfig, Persistor, Storage } from 'redux-persist';
import createSagaMiddleware from 'redux-saga';
import auth, { AuthState } from '../reducers/auth';

// Define the persistence key manually since the import is failing
interface PersistState {
  _persist: { version: number; rehydrated: boolean };
}

// 1. Storage setup
const mockStorage: Storage = {
  getItem: async () => null,
  setItem: async () => null,
  removeItem: async () => null,
};

// 2. State definition incorporating the persistence key
export interface RootState {
  auth: AuthState & PersistState;
}

const authPersistConfig: PersistConfig<AuthState> = {
  key: 'auth',
  storage: mockStorage,
  whitelist: [],
};

// 3. Reducer configuration with strict casting
const rootReducer: Reducer<RootState, AnyAction> = combineReducers({
  auth: persistReducer(authPersistConfig, auth) as Reducer<AuthState & PersistState, AnyAction>,
});

const rootPersistConfig: PersistConfig<RootState> = {
  key: 'root',
  storage: mockStorage,
  whitelist: [],
};

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

export interface StoreWithPersistor {
  store: Store<RootState, AnyAction>;
  persistor: Persistor;
  runSaga: ReturnType<typeof createSagaMiddleware>['run'];
}

export default function configureStore(): StoreWithPersistor {
  const sagaMiddleware = createSagaMiddleware();
  const store = createStore(persistedReducer, applyMiddleware(sagaMiddleware));
  const persistor = persistStore(store);
  
  return { 
    store, 
    persistor, 
    runSaga: sagaMiddleware.run 
  };
}