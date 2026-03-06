import { createContext, useContext, useState } from "react";
import { loginAdmin } from "../api/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("adminUser")) || null
  );

  const [token, setToken] = useState(
    localStorage.getItem("adminToken") || null
  );

  const login = async (email, password) => {

    try {

      const data = await loginAdmin(email, password);

      const admin = data.admin;
      const jwtToken = data.token;

      localStorage.setItem("adminUser", JSON.stringify(admin));
      localStorage.setItem("adminToken", jwtToken);

      setUser(admin);
      setToken(jwtToken);

      return true;

    } catch (err) {

      console.error(err);
      return false;

    }

  };

  const logout = () => {

    localStorage.removeItem("adminUser");
    localStorage.removeItem("adminToken");

    setUser(null);
    setToken(null);

  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );

};

export const useAuth = () => useContext(AuthContext);