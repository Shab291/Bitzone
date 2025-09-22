import { useState, useEffect } from "react";
import { useAdminContext } from "../context/AdminContext";
import axios from "axios";
import FormatDate from "../components/FormateDate";

const Agent = () => {
  const { backend_url, loading, setLoading } = useAdminContext();
  const [currentView, setCurrentView] = useState("register");
  const [formData, setFormData] = useState({
    name: "",
    userId: "",
    password: "",
    previousPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState(null);
  const [agents, setAgents] = useState([]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form for Register Agent
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await axios.post(
        `${backend_url}/api/agent/register`,
        formData
      );

      setMessage(
        response.data.message ||
          (response.data.success
            ? "Agent registered successfully!"
            : "Failed to register agent.")
      );

      if (response.data.success) {
        setFormData({ name: "", userId: "", password: "" }); // reset form
        fetchAgents(); // reload agent list
      }
    } catch (error) {
      setMessage("Error: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  // Submit form for Resetting Agent Password
  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    // Validate passwords match
    if (formData.newPassword !== formData.confirmPassword) {
      setMessage("New password and confirmation do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${backend_url}/api/agent/reset`, {
        userId: formData.userId,
        previousPassword: formData.previousPassword,
        newPassword: formData.newPassword,
        confirmPassword: formData.confirmPassword,
      });

      setMessage(
        response.data.message ||
          (response.data.success
            ? "Password reset successfully!"
            : "Failed to reset password.")
      );

      if (response.data.success) {
        setFormData({
          ...formData,
          previousPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      }
    } catch (error) {
      setMessage("Error: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  // Fetch agents list
  const fetchAgents = async () => {
    try {
      const response = await axios.get(`${backend_url}/api/agent/getall`);

      setAgents(response.data.agent || []);
    } catch (error) {
      console.error("Failed to fetch agents", error);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const toggleChangeView = () => {
    setCurrentView((prev) => (prev === "register" ? "reset" : "register"));
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      {currentView === "register" ? (
        <>
          {/* Left Side - Agent Register */}
          <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
              Register New Agent
            </h2>

            {message && (
              <div className="mb-4 text-center text-sm font-medium text-blue-600">
                {message}
              </div>
            )}

            <form onSubmit={handleRegisterSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  User ID
                </label>
                <input
                  type="text"
                  name="userId"
                  value={formData.userId}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md transform hover:scale-[1.02] transition disabled:opacity-50"
              >
                {loading ? "Registering..." : "Register Agent"}
              </button>
            </form>
            <p className="mt-2 text-center">
              Reset Agent{" "}
              <span
                onClick={toggleChangeView}
                className="cursor-pointer underline"
              >
                Password
              </span>{" "}
            </p>
          </div>
        </>
      ) : (
        <>
          {/* Left Side - Agent ResetPassword */}
          <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
              Reset Agent Password
            </h2>

            {message && (
              <div className="mb-4 text-center text-sm font-medium text-blue-600">
                {message}
              </div>
            )}

            <form onSubmit={handleResetSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  User ID
                </label>
                <input
                  type="text"
                  name="userId"
                  value={formData.userId}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Previous Password
                </label>
                <input
                  type="password"
                  name="previousPassword"
                  value={formData.previousPassword}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  New Password
                </label>
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md transform hover:scale-[1.02] transition disabled:opacity-50"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>
            <p className="mt-2 text-center">
              New Agent{" "}
              <span
                onClick={toggleChangeView}
                className="cursor-pointer underline"
              >
                Registration
              </span>
            </p>
          </div>
        </>
      )}

      {/* Right Side - Agents List */}
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Agent List
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">User ID</th>
                <th className="py-3 px-4 text-left">Date Created</th>
              </tr>
            </thead>
            <tbody>
              {agents.length > 0 ? (
                agents.map((agent, idx) => (
                  <tr
                    key={idx}
                    className="odd:bg-gray-50 even:bg-gray-100 hover:bg-blue-50 transition"
                  >
                    <td className="py-3 px-4">{agent.name}</td>
                    <td className="py-3 px-4">{agent.userId}</td>
                    <td className="py-3 px-4">
                      <FormatDate date={agent.createdAt || new Date()} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="text-center py-4 text-gray-500 italic"
                  >
                    No agents found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Agent;
