import { configureStore } from '@reduxjs/toolkit';

import listsApi from '../features/lists/listsApi'
import todosApi from '../features/todos/todosApi'
import authReducer from '../features/auth/authSlice'

export const store = configureStore({
  reducer: {
    [listsApi.reducerPath]: listsApi.reducer,
    [todosApi.reducerPath]: todosApi.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>{
    return getDefaultMiddleware()
      .concat(listsApi.middleware)
      .concat(todosApi.middleware);
  }
});
