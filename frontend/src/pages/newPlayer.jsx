import { useState, useEffect } from "react";
import GameTagInput from "../components/GameTagInput";
import { toast } from "react-toastify";
import axios from "axios";
import { useAgentContext } from "../context/AgentContext";

const CreatePlayer = () => {
  const { backend_url, loading, setLoading, token, setToken } =
    useAgentContext();

  const [agents, setAgents] = useState([]);
  const [selectedGames, setSelectedGames] = useState([]);
  const [formData, setFormData] = useState({
    playerName: "",
    fbProfileLink: "",
    pageName: "",
    sourceMethod: "",
    adLink: "",
    agents: "",
    freePlay: false,
    freePlayAmount: 0,
    payment: false,
    game: "",
  });

  //Pages for Input
  const pages = [
    "Money Vault",
    "Money Mansion",
    "Money Adventure",
    "Lucky Vault",
    "Vegas Vault",
    "Fortune Fishing Slots",
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? checked
          : name === "agents"
          ? value.split(",")
          : value,
    });
  };

  // Fetch agents list
  const fetchAgents = async () => {
    try {
      const response = await axios.get(`${backend_url}/api/agent/getall`);

      const agentList = response.data.agent;

      if (Array.isArray(agentList)) {
        setAgents(
          agentList.map((agent) => ({
            id: agent._id,
            name: agent.name,
            userId: agent.userId,
          }))
        );
      } else {
        setAgents([]);
      }
    } catch (error) {
      console.error("Failed to fetch agents", error);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${backend_url}/api/player/create`, {
        ...formData,
        game: selectedGames, // send selected games array
      });

      if (response.data.success) {
        toast.success("✅ Player created successfully!");
        setSelectedGames([]);
      }
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to create player");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" flex items-center justify-center mt-16">
      <div className="w-full max-w-2xl bg-gray-500 rounded-xl shadow-lg p-4">
        <h2 className="text-3xl font-bold text-center mb-6 text-yellow-400">
          Create New Player
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-slate-800">
          {/* Player Name */}
          <input
            type="text"
            name="playerName"
            value={formData.playerName}
            onChange={handleChange}
            placeholder="Player Name"
            required
            className="w-full bg-slate-100 border border-gray-700 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          {/* FB Profile Link */}
          <input
            type="url"
            name="fbProfileLink"
            value={formData.fbProfileLink}
            onChange={handleChange}
            placeholder="Facebook Profile Link"
            className="w-full bg-slate-100 border border-gray-700 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          {/* Page Name (Dropdown) */}
          <select
            name="pageName"
            value={formData.pageName}
            onChange={handleChange}
            className="w-full bg-slate-100 border border-gray-700 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="">----Select Page----</option>
            {pages.map((page, index) => (
              <option key={index} value={page}>
                {page}
              </option>
            ))}
          </select>

          {/* Source Method (Dropdown)  */}
          <select
            name="sourceMethod"
            value={formData.sourceMethod}
            onChange={handleChange}
            className="w-full bg-slate-100 border border-gray-700 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="">----Select Source ----</option>
            {["Organic", "Promo", "Ad", "Hunt"].map((source, index) => (
              <option key={index} value={source}>
                {source}
              </option>
            ))}
          </select>

          {/* Ad Link */}
          <input
            type="url"
            name="adLink"
            value={formData.adLink}
            onChange={handleChange}
            placeholder="Ad Link"
            className="w-full bg-slate-100 border border-gray-700 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          {/* Agents (DropDown) */}
          <select
            name="agents"
            value={formData.agents}
            onChange={handleChange}
            className="w-full bg-slate-100 border border-gray-700 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="">----Select Agent ----</option>
            {agents.map((agent) => (
              <option key={agent.id} value={agent.userId}>
                {agent.name}
              </option>
            ))}
          </select>

          {/* Game List */}
          <GameTagInput
            selectedGames={selectedGames}
            setSelectedGames={setSelectedGames}
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 transition transform hover:scale-105"
          >
            Create Player
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePlayer;
