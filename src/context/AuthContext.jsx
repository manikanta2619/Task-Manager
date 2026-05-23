import { createContext, useEffect, useMemo, useReducer } from 'react';
import { authApi } from '../api/services';
import { clearAuth, getStoredUser, getToken, saveAuth } from '../utils/token';

const AuthContext = createContext(null);

const initialState = {
  token: getToken(),
  user: getStoredUser(),
  loading: false,
  error: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'AUTH_START':
      return { ...state, loading: true, error: '' };
    case 'AUTH_SUCCESS':
      return { ...state, loading: false, token: action.payload.token, user: action.payload.user };
    case 'AUTH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'LOGOUT':
      return { ...state, token: null, user: null, loading: false, error: '' };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (state.token && state.user) {
      saveAuth(state.token, state.user);
    }
  }, [state.token, state.user]);

  const login = async (email, password) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const { data } = await authApi.login({ email, password });
      dispatch({ type: 'AUTH_SUCCESS', payload: data });
      saveAuth(data.token, data.user);
      return data.user;
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      dispatch({ type: 'AUTH_ERROR', payload: message });
      throw new Error(message);
    }
  };

  const logout = () => {
    clearAuth();
    dispatch({ type: 'LOGOUT' });
  };

  const value = useMemo(
    () => ({ ...state, isAuthenticated: Boolean(state.token && state.user), login, logout }),
    [state],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
