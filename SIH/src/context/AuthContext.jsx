import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const API_BASE_URL = (typeof window !== "undefined" && window.location.hostname === "127.0.0.1")
  ? "http://127.0.0.1:8000/api"
  : "http://localhost:8000/api";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("skillbank_user");
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("skillbank_token") || null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sync state with localStorage
  useEffect(() => {
    if (user && token) {
      localStorage.setItem("skillbank_user", JSON.stringify(user));
      localStorage.setItem("skillbank_token", token);
    } else {
      localStorage.removeItem("skillbank_user");
      localStorage.removeItem("skillbank_token");
    }
  }, [user, token]);

  /**
   * Logs in via Google OAuth Credential (JWT).
   * Sends the credential token to FastAPI /api/auth/google for secure verification.
   */
  const loginWithGoogle = async (credential) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ credential })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Server returned HTTP ${res.status}`);
      }

      const data = await res.json();
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("skillbank_user", JSON.stringify(data.user));
      localStorage.setItem("skillbank_token", data.token);
      return data.user;
    } catch (err) {
      console.error("Google authentication error:", err);
      setError(err.message || "Failed to authenticate with Google.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("skillbank_user");
    localStorage.removeItem("skillbank_token");
  };

  const updateUserProfile = (partialUpdates) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...partialUpdates };
      localStorage.setItem("skillbank_user", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        loading,
        error,
        loginWithGoogle,
        logout,
        updateUserProfile,
        setUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
