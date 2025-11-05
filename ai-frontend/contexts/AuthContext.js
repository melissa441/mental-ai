import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authAPI } from "../services/api"; // your API helper

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  // 🔍 Check if user is authenticated
  const checkAuthState = async () => {
    try {
      const token = await AsyncStorage.getItem("access_token");

      if (token) {
        try {
          const response = await authAPI.getUser(); // Fetch user info
          setUser(response.data);
          setIsAuthenticated(true);
        } catch (error) {
          // Token invalid or expired — clear storage
          await AsyncStorage.multiRemove(["access_token", "refresh_token"]);
          setIsAuthenticated(false);
          setUser(null);
        }
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Error checking auth state:", error);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  // 🔐 Handle user login
  const login = async (username, password) => {
    try {
      const response = await authAPI.login({ username, password });
      const { tokens, user: userData } = response.data;

      // ✅ Store tokens as strings
      await AsyncStorage.setItem("access_token", String(tokens.access));
      await AsyncStorage.setItem("refresh_token", String(tokens.refresh));

      setUser(userData);
      setIsAuthenticated(true);

      return { success: true };
    } catch (error) {
      console.error("Login error:", error);
      setIsAuthenticated(false);
      return { success: false, error: error.response?.data || "Login failed" };
    }
  };

  // 🧾 Handle user registration
  const register = async (username, email, password) => {
    try {
      const response = await authAPI.register({ username, email, password });
      const { tokens, user: userData } = response.data;

      // ✅ Store tokens safely
      await AsyncStorage.setItem("access_token", String(tokens.access));
      await AsyncStorage.setItem("refresh_token", String(tokens.refresh));

      setUser(userData);
      setIsAuthenticated(true);

      return { success: true };
    } catch (error) {
      console.error("Registration error:", error);
      setIsAuthenticated(false);
      let errorMessage = "Registration failed";
      if (error.response?.data) {
        // Handle different error formats
        if (typeof error.response.data === "string") {
          errorMessage = error.response.data;
        } else if (error.response.data.detail) {
          errorMessage = error.response.data.detail;
        } else if (error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (typeof error.response.data === "object") {
          // Convert object to string
          errorMessage = JSON.stringify(error.response.data);
        }
      }
      return {
        success: false,
        error: errorMessage,
      };
    }
  };

  // 🚪 Handle user logout
  const logout = async () => {
    try {
      await AsyncStorage.multiRemove(["access_token", "refresh_token"]);
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  // 🌍 Provide auth context to app
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
