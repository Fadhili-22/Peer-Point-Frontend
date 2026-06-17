import { createContext, useContext, useMemo, useState } from "react";
import { mockUsers } from "../data/mockUsers";

const AuthContext = createContext(null);

const STORAGE_KEY = "peerpoint_user";

function loadStoredUser() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function toPublicUser(account) {
  return {
    id: account.id,
    fullName: account.fullName,
    email: account.email,
    role: account.role,
    isVerified: account.isVerified,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadStoredUser());
  const [registeredUsers, setRegisteredUsers] = useState(mockUsers);

  const persistUser = (nextUser) => {
    if (nextUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    setUser(nextUser);
  };

  const login = (email, password) => {
    const account = registeredUsers.find(
      (entry) =>
        entry.email.toLowerCase() === email.toLowerCase() &&
        entry.password === password
    );

    if (!account) {
      return { success: false, error: "Invalid email or password." };
    }

    const publicUser = toPublicUser(account);
    persistUser(publicUser);

    let redirectTo = "/";
    if (account.role === "student") {
      redirectTo = "/student";
    } else if (account.role === "counsellor") {
      redirectTo = account.isVerified ? "/counsellor" : "/pending-approval";
    } else if (account.role === "admin") {
      redirectTo = "/admin";
    }

    return { success: true, redirectTo };
  };

  const signup = ({ fullName, email, password, role }) => {
    if (!email.toLowerCase().endsWith("@strathmore.edu")) {
      return {
        success: false,
        field: "email",
        error: "Please use your Strathmore University email address.",
      };
    }

    const exists = registeredUsers.some(
      (entry) => entry.email.toLowerCase() === email.toLowerCase()
    );

    if (exists) {
      return {
        success: false,
        field: "email",
        error: "An account with this email already exists.",
      };
    }

    const nextId =
      registeredUsers.reduce((max, entry) => Math.max(max, entry.id), 0) + 1;

    const newAccount = {
      id: nextId,
      fullName,
      email,
      password,
      role,
      isVerified: role !== "counsellor",
    };

    setRegisteredUsers((prev) => [...prev, newAccount]);

    const publicUser = toPublicUser(newAccount);
    persistUser(publicUser);

    let redirectTo = "/";
    if (role === "student") {
      redirectTo = "/student";
    } else if (role === "counsellor") {
      redirectTo = newAccount.isVerified ? "/counsellor" : "/pending-approval";
    } else if (role === "admin") {
      redirectTo = "/admin";
    }

    return { success: true, redirectTo };
  };

  const logout = () => {
    persistUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      login,
      signup,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
