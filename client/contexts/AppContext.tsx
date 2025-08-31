import {
  createContext,
  useContext,
  useReducer,
  ReactNode,
  useEffect,
  useRef,
} from "react";

import { z } from "zod";
import {
  RegisterUserSchema,
  LoginUserSchema,
  VerifyEmailSchema,
  VerifyPhoneSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  UpdateUserSchema,
  CreateOrgSchema,
  UpdateOrgSchema,
  CreateOpportunitySchema,
  CreateApplicationSchema,
  CreateTalentProfileSchema,
  CreateReportSchema,
  CreateMentorshipSchema,
} from "../../shared/schemas";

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
  method: "GET" | "POST" | "PATCH" | "DELETE";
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
  | { type: "LOGIN_SUCCESS"; token: string; user: User }
  | { type: "LOGOUT" }
  | { type: "SELECT_ACTION"; action: APIAction }
  | { type: "SET_LOADING"; isLoading: boolean }
  | { type: "SET_RESPONSE"; response: any }
  | { type: "UPDATE_USER"; user: User };

const initialState: AppState = {
  isAuthenticated: false, // Demo mode disabled for production
  authToken: null,
  currentUser: null,
  selectedAction: null,
  isLoading: false,
  lastResponse: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        ...state,
        isAuthenticated: true,
        authToken: action.token,
        currentUser: action.user,
      };
    case "LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
        authToken: null,
        currentUser: null,
        selectedAction: null,
        lastResponse: null,
      };
    case "SELECT_ACTION":
      return {
        ...state,
        selectedAction: action.action,
        lastResponse: null,
      };
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.isLoading,
      };
    case "SET_RESPONSE":
      return {
        ...state,
        lastResponse: action.response,
        isLoading: false,
      };
    case "UPDATE_USER":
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

import { API_BASE_URL } from "../lib/constants";

// Map action IDs to their Zod schemas
const actionSchemas: Record<string, z.ZodObject<any, any, any>> = {
  "auth-register": RegisterUserSchema,
  "auth-login": LoginUserSchema,
  "auth-verify-email-confirm": VerifyEmailSchema,
  "auth-verify-phone-confirm": VerifyPhoneSchema,
  "auth-forgot-password": ForgotPasswordSchema,
  "auth-reset-password": ResetPasswordSchema,
  "users-update-me": UpdateUserSchema,
  "orgs-create": CreateOrgSchema,
  "orgs-update": UpdateOrgSchema,
  "opportunities-create": CreateOpportunitySchema,
  "applications-create": CreateApplicationSchema,
  "talent-profiles-create-me": CreateTalentProfileSchema,
  "reports-create": CreateReportSchema,
  "mentorships-create": CreateMentorshipSchema,
};

const autoInjectUserIds: Record<string, string> = {
  "applications-create": "userId",
  "learning-resources-create": "createdById",
  "mentorships-create": "mentorId",
  "opportunities-create": "postedById",
  "org-invites-create": "inviterId",
  "orgs-create": "ownerUserId",
  "reports-create": "reporterId",
  "talent-profiles-create-me": "userId",
};

function decodeJwt(token: string): any {
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const expiryTimerRef = useRef<number | null>(null);

  const clearExpiryTimer = () => {
    if (expiryTimerRef.current) {
      clearTimeout(expiryTimerRef.current);
      expiryTimerRef.current = null;
    }
  };

  const scheduleLogoutAtExpiry = (token: string) => {
    const payload = decodeJwt(token);
    if (!payload || !payload.exp) return;
    const msUntilExpiry = payload.exp * 1000 - Date.now();
    const performLogout = () => {
      clearExpiryTimer();
      localStorage.removeItem("talent_auth_token");
      localStorage.removeItem("talent_current_user");
      dispatch({ type: "LOGOUT" });
    };
    if (msUntilExpiry <= 0) {
      performLogout();
      return;
    }
    clearExpiryTimer();
    expiryTimerRef.current = window.setTimeout(() => {
      performLogout();
    }, msUntilExpiry);
  };

  // Load auth state from localStorage on app start
  useEffect(() => {
    const savedToken = localStorage.getItem("talent_auth_token");
    const savedUser = localStorage.getItem("talent_current_user");

    if (savedToken && savedUser) {
      try {
        const user = JSON.parse(savedUser);
        const payload = decodeJwt(savedToken);
        const role = (user?.role || payload?.role || "")
          .toString()
          .toLowerCase();
        const isExpired = !payload?.exp || payload.exp * 1000 <= Date.now();
        if (isExpired || role !== "admin") {
          localStorage.removeItem("talent_auth_token");
          localStorage.removeItem("talent_current_user");
        } else {
          dispatch({ type: "LOGIN_SUCCESS", token: savedToken, user });
          scheduleLogoutAtExpiry(savedToken);
        }
      } catch (error) {
        console.error("App Load - Error parsing saved user:", error);
        localStorage.removeItem("talent_auth_token");
        localStorage.removeItem("talent_current_user");
      }
    }

    return () => clearExpiryTimer();
  }, []);

  const login = async (email: string, password: string) => {
    dispatch({ type: "SET_LOADING", isLoading: true });

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        let raw: any = null;
        try {
          raw = await response.clone().json();
        } catch {
          try {
            raw = await response.text();
          } catch {
            raw = null;
          }
        }
        const message =
          typeof raw === "string"
            ? raw
            : raw?.message || `Login failed (${response.status})`;
        throw new Error(message);
      }

      const data = await response.json();
      const { accessToken, user } = data;

      const role = (user?.role || decodeJwt(accessToken)?.role || "")
        .toString()
        .toLowerCase();
      if (role !== "admin") {
        throw new Error("Admin access required");
      }

      // Save to localStorage
      localStorage.setItem("talent_auth_token", accessToken);
      localStorage.setItem("talent_current_user", JSON.stringify(user));

      dispatch({ type: "LOGIN_SUCCESS", token: accessToken, user });
      scheduleLogoutAtExpiry(accessToken);
      dispatch({ type: "SET_LOADING", isLoading: false });
    } catch (error) {
      dispatch({ type: "SET_LOADING", isLoading: false });
      throw error;
    }
  };

  const logout = () => {
    clearExpiryTimer();
    localStorage.removeItem("talent_auth_token");
    localStorage.removeItem("talent_current_user");
    dispatch({ type: "LOGOUT" });
  };

  const executeAction = async (actionData: any) => {
    if (!state.selectedAction) return;

    // Check if authentication is required but token is missing
    if (state.selectedAction.requiresAuth && !state.authToken) {
      dispatch({
        type: "SET_RESPONSE",
        response: {
          error: "Authentication required for this action. Please log in.",
        },
      });
      dispatch({ type: "SET_LOADING", isLoading: false }); // Also reset loading
      return; // Stop execution
    }

    dispatch({ type: "SET_LOADING", isLoading: true });

    try {
      // Validate actionData against the schema if one exists for the action
      const schema = actionSchemas[state.selectedAction.id];
      let validatedData = actionData;
      if (schema) {
        validatedData = schema.parse(actionData); // Zod will throw if validation fails
      }

      // Auto-inject user ID if required
      const userIdField = autoInjectUserIds[state.selectedAction.id];
      if (userIdField && state.currentUser?.id && !validatedData[userIdField]) {
        validatedData = {
          ...validatedData,
          [userIdField]: state.currentUser.id,
        };
      }

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      if (state.authToken && state.selectedAction.requiresAuth) {
        console.log("Execute Action - state.authToken:", state.authToken);
        console.log(
          "Execute Action - requiresAuth:",
          state.selectedAction.requiresAuth,
        );
        headers.Authorization = `Bearer ${state.authToken}`;
      }

      let url = `${API_BASE_URL}${state.selectedAction.endpoint}`;
      let body: string | undefined;

      // Replace URL parameters for GET requests with IDs
      if (state.selectedAction.method === "GET" && validatedData.id) {
        url = url.replace("{id}", validatedData.id);
      }

      // For POST/PATCH requests, include body
      if (["POST", "PATCH"].includes(state.selectedAction.method)) {
        body = JSON.stringify(validatedData);
      }

      const response = await fetch(url, {
        method: state.selectedAction.method,
        headers,
        body,
      });

      const responseData = await response.json();

      const displayHeaders = Object.fromEntries(response.headers.entries());
      if (headers.Authorization) {
        displayHeaders["Authorization (Request)"] = headers.Authorization;
      }

      dispatch({
        type: "SET_RESPONSE",
        response: {
          status: response.status,
          statusText: response.statusText,
          headers: displayHeaders,
          data: responseData,
        },
      });
    } catch (error) {
      let errorMessage = "Unknown error occurred";
      if (error instanceof z.ZodError) {
        errorMessage = `Validation Error: ${error.errors.map((e) => e.message).join(", ")}`;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      dispatch({
        type: "SET_RESPONSE",
        response: {
          error: errorMessage,
        },
      });
    }
  };

  return (
    <AppContext.Provider
      value={{ state, dispatch, login, logout, executeAction }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
