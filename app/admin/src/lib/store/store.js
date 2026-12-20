import { configureStore, combineReducers } from '@reduxjs/toolkit'
import authReducer from '../auth/authSlice'
import { apiSlice } from '../api/apiSlice'

const reduce = combineReducers({auth:authReducer,[apiSlice.reducerPath]:apiSlice.reducer});
export const store = configureStore({
  reducer(state,action){
    if(action.type==='auth/logout' || action.type==='auth/setCredentials')state=undefined;
    return reduce(state,action);
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(apiSlice.middleware),
})

export default store;