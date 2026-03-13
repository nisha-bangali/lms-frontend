

// AuthContext.js
import { createContext, useState, useEffect } from "react";
import { redirect } from "react-router-dom";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const url = "http://localhost:5000"
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check user authentication status on component mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(url + "/api/auth/me", {
          credentials: "include", // Include cookies for authentication
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        }else {
          setUser(null);
        }
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const login = async (email, password) => {
    const res = await fetch(url +"/api/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    
    if (!res.ok) {
       toast.error("Invalid email or password")
      return
    }

    if (res.ok) setUser(data.user);
    return data;
  };

  const register = async (name, email, password, role) => {
    const res = await fetch(url + "/api/user/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name, email, password ,role}),
    });
    const data = await res.json();
    if (res.ok) setUser(data.user);
    return data;
  };

  const logout = async () => {
    await fetch(url + "/api/user/logout", {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
    redirect("/login");
  };

  return (
    <AuthContext.Provider value={{url, user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
