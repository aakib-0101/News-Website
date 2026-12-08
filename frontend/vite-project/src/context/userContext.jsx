import React, { useState, useEffect } from "react";
import axios from "axios";

const UserContext = React.createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token || token === "undefined" || token === "null") {
        setLoading(false);
        return;
      }

      try {
        const baseUrl = (import.meta.env.VITE_API_URL || "https://dailynews-backend.onrender.com").replace(/\/$/, "");
        const response = await axios.get(`${baseUrl}/user/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setUser(response.data);
      } catch (error) {
        console.error("/user/me failed:", error.response?.status, error.response?.data || error.message);
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);
  function login(userData, token) {
    setUser(userData);
    if (token) {
      localStorage.setItem("token", token);
    }
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("token");
  }

  return (
    <UserContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </UserContext.Provider>
  );
}

export default UserContext;
export { UserProvider };