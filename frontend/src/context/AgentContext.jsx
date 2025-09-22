import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AgentContext = createContext();

export const AgentContextProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState();

  const backend_url = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  useEffect(() => {}, [token]);

  const value = { backend_url, token, setToken, loading, setLoading, navigate };

  return (
    <AgentContext.Provider value={value}>{children}</AgentContext.Provider>
  );
};

//Custom Hooke for Agent Context
export const useAgentContext = () => {
  const context = useContext(AgentContext);
  return context;
};
