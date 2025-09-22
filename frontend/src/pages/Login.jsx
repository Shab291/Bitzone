import { useState } from "react";
import { useAgentContext } from "../context/AgentContext";
import axios from "axios";
import { toast } from "react-toastify";

export default function Login() {
  const { backend_url, setToken, loading, setLoading, navigate } =
    useAgentContext();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const response = await axios.post(`${backend_url}/api/agent/login`, {
        userId,
        password,
      });
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        navigate("/");
        toast.success(response.data.message || "Login successful!");
      } else {
        toast.error(response.data.message || "Login Failed");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-y-20 min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <h3 className="text-center text-3xl font-bold text-white">
        Welcome To BitZone Gaming
      </h3>
      <div className="w-full max-w-md rounded-2xl bg-white/5 p-8 shadow-xl backdrop-blur-sm border border-white/10">
        <h2 className="mb-6 text-center text-2xl font-bold text-white">
          🎰 Agent Login
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Agent Name */}
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Agent UserId
            </label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter your userId"
              required
              className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-white placeholder-gray-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-white placeholder-gray-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-600 px-4 py-2 font-semibold text-black shadow-lg hover:from-yellow-300 hover:to-yellow-500 transition-all"
          >
            {loading ? "Logging In" : "Log In"}
          </button>
        </form>
      </div>
    </div>
  );
}
