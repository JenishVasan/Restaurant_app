import { configureStore,combineReducers } from "@reduxjs/toolkit";
import { persistStore,persistReducer } from "redux-persist";
import authReducer from './Slice/authSlice';
import foodReducer from './Slice/foodSlice';

const customStorage = {
  getItem: (key) => Promise.resolve(window.localStorage.getItem(key)),
  setItem: (key, item) => Promise.resolve(window.localStorage.setItem(key, item)),
  removeItem: (key) => Promise.resolve(window.localStorage.removeItem(key)),
};

const rootReducer=combineReducers({
    auth: authReducer,
    food: foodReducer,
})

const persistConfig = {
  key: 'zomato',
  storage: customStorage,
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false
        })
});

export const persistor=persistStore(store);
export default store;