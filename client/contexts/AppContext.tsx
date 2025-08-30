import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
}

export interface APIAction {
  id: string;
  name: string;
  category: string;
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  endpoint: string;
  description: string;
  requiresAuth: boolean;
  requiresAdmin?: boolean;
}

interface AppState {
  isAuthenticated: boolean;
  authToken: string | null;
  currentUser: User | null;
  selectedAction: APIAction | null;
  isLoading: boolean;
  lastResponse: any;
}

type AppAction =
  | { type: 'LOGIN_SUCCESS'; token: string; user: User }
  | { type: 'LOGOUT' }
  | { type: 'SELECT_ACTION'; action: APIAction }
  | { type: 'SET_LOADING'; isLoading: boolean }
  | { type: 'SET_RESPONSE'; response: any }
  | { type: 'UPDATE_USER'; user: User };

const initialState: AppState = {
  isAuthenticated: true, // Demo mode enabled
  authToken: 'demo-token-123',
  currentUser: {
    id: 'demo-user-123',
    email: 'demo@talent.ng',
    firstName: 'Demo',
    lastName: 'User',
    role: 'USER',
    isEmailVerified: true,
    isPhoneVerified: false,
  },
  selectedAction: {
    id: 'orgs-create',
    name: 'Create Organization',
    category: 'Organizations',
    method: 'POST',
    endpoint: '/api/v1/organizations',
    description: 'Create a new organization',
    requiresAuth: true,
  },
  isLoading: false,
  lastResponse: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isAuthenticated: true,
        authToken: action.token,
        currentUser: action.user,
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        authToken: null,
        currentUser: null,
        selectedAction: null,
        lastResponse: null,
      };
    case 'SELECT_ACTION':
      return {
        ...state,
        selectedAction: action.action,
        lastResponse: null,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.isLoading,
      };
    case 'SET_RESPONSE':
      return {
        ...state,
        lastResponse: action.response,
        isLoading: false,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        currentUser: action.user,
      };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  executeAction: (actionData: any) => Promise<void>;
} | null>(null);

const API_BASE_URL = 'https://api.talent.ng'; // Update this to the actual API base URL
// For testing purposes, you can change this to a different URL or use a mock server

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load auth state from localStorage on app start
  useEffect(() => {
    const savedToken = localStorage.getItem('talent_auth_token');
    const savedUser = localStorage.getItem('talent_current_user');
    
    if (savedToken && savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: 'LOGIN_SUCCESS', token: savedToken, user });
      } catch (error) {
        // Clear invalid data
        localStorage.removeItem('talent_auth_token');
        localStorage.removeItem('talent_current_user');
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    dispatch({ type: 'SET_LOADING', isLoading: true });
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Login failed');
      }

      const data = await response.json();
      const { token, user } = data;

      // Save to localStorage
      localStorage.setItem('talent_auth_token', token);
      localStorage.setItem('talent_current_user', JSON.stringify(user));

      dispatch({ type: 'LOGIN_SUCCESS', token, user });
    } catch (error) {
      dispatch({ type: 'SET_LOADING', isLoading: false });
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('talent_auth_token');
    localStorage.removeItem('talent_current_user');
    dispatch({ type: 'LOGOUT' });
  };

  const executeAction = async (actionData: any) => {
    if (!state.selectedAction) return;

    dispatch({ type: 'SET_LOADING', isLoading: true });

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      if (state.authToken && state.selectedAction.requiresAuth) {
        headers.Authorization = `Bearer ${state.authToken}`;
      }

      let url = `${API_BASE_URL}${state.selectedAction.endpoint}`;
      let body: string | undefined;

      // Replace URL parameters for GET requests with IDs
      if (state.selectedAction.method === 'GET' && actionData.id) {
        url = url.replace('{id}', actionData.id);
      }

      // For POST/PATCH requests, include body
      if (['POST', 'PATCH'].includes(state.selectedAction.method)) {
        body = JSON.stringify(actionData);
      }

      const response = await fetch(url, {
        method: state.selectedAction.method,
        headers,
        body,
      });

      const responseData = await response.json();
      
      dispatch({ 
        type: 'SET_RESPONSE', 
        response: {
          status: response.status,
          statusText: response.statusText,
          headers: Object.fromEntries(response.headers.entries()),
          data: responseData,
        }
      });

    } catch (error) {
      dispatch({ 
        type: 'SET_RESPONSE', 
        response: {
          error: error instanceof Error ? error.message : 'Unknown error occurred',
        }
      });
    }
  };

  return (
    <AppContext.Provider value={{ state, dispatch, login, logout, executeAction }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
