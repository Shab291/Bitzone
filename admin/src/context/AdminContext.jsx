import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminContext = createContext();

export const AdminContextProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("adminToken"));
  const [admin, setAdmin] = useState(null);

  const backend_url = import.meta.env.VITE_BACKEND_URL;
  const currency = "$";
  const navigate = useNavigate();

  useEffect(() => {}, [token]);

  //Fetch Admin Login Info from Backend
  const adminLogin = async (email, password) => {
    try {
      setLoading(true);

      const response = await axios.post(`${backend_url}/api/admin/login`, {
        email,
        password,
      });

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("adminToken", token);
        toast.success("Login successful!");
        return { success: true };
      } else {
        toast.error(response.data.message);
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      console.error("Login error:", error);
      const message =
        error.response?.data?.message || "Login failed. Please try again.";
      toast.error(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  //Handle Logout
  const handleLogout = () => {
    setToken(null);
    setAdmin(null);
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/login");
    toast.info("You have been logged out.");
  };

  const value = {
    backend_url,
    loading,
    setLoading,
    navigate,
    admin,
    token,
    setToken,
    adminLogin,
    handleLogout,
  };

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
};

//Custom Hooke for Admin Context
export const useAdminContext = () => {
  const context = useContext(AdminContext);
  return context;
};
