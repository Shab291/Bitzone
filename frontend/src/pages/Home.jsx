import { useState, useEffect } from "react";
import { useAgentContext } from "../context/AgentContext";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaVault,
  FaLandmark,
  FaMoneyBillWave,
  FaDice,
  FaGem,
  FaFish,
} from "react-icons/fa6";

const pages = [
  { name: "Money Vault", icon: <FaVault /> },
  { name: "Money Mansion", icon: <FaLandmark /> },
  { name: "Money Adventure", icon: <FaMoneyBillWave /> },
  { name: "Lucky Vault", icon: <FaDice /> },
  { name: "Vegas Vault", icon: <FaGem /> },
  { name: "Fortune Fishing", icon: <FaFish /> },
];

const Home = () => {
  const { backend_url } = useAgentContext();
  const [activePage, setActivePage] = useState(null);
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  //Fetch Players List form DataBase
  const fetchPlayersList = async () => {
    try {
      const response = await axios.get(`${backend_url}/api/player/getall`);

      if (response.data.success && Array.isArray(response.data.players)) {
        setPlayers(response.data.players);
      } else {
        setPlayers([]);
      }
    } catch (error) {
      toast.error("Error fetching players", error.message);
    }
  };

  // Fetch players when a page is selected
  useEffect(() => {
    if (activePage) {
      fetchPlayersList();
    }
  }, [activePage]);

  const handleSearchClick = () => {};

  const filteredPlayers = players.filter((p) =>
    p.playerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen p-6">
      {/* Page Icons */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-6 mb-8 text-center">
        {pages.map((page) => (
          <div
            key={page.name}
            onClick={() =>
              setActivePage(activePage === page.name ? null : page.name)
            }
            className={`cursor-pointer p-4 rounded-xl shadow-md transition transform hover:scale-105 ${
              activePage === page.name
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-800"
            }`}
          >
            <div className="text-3xl mb-2">{page.icon}</div>
            <p className="font-medium">{page.name}</p>
          </div>
        ))}
      </div>

      {/* Player List */}
      {activePage && (
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            {activePage} Players
          </h2>

          <div className="relative w-full">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search player by name..."
              className="w-full bg-slate-100 text-slate-800 border border-gray-700 p-3 pr-12 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <button
              type="button"
              onClick={handleSearchClick}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-yellow-500"
            >
              🔍
            </button>

            {/* Popup list */}
            {search && filteredPlayers.length > 0 && (
              <ul className="absolute z-10 mt-1 max-h-48 w-full overflow-auto rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                {filteredPlayers.map((player) => (
                  <li
                    key={player._id}
                    onClick={() => {
                      setSelectedPlayer(player);
                      setSearch(player.playerName); // optionally set input to selected name
                    }}
                    className="cursor-pointer px-4 py-2 hover:bg-yellow-400 hover:text-black"
                  >
                    {player.playerName}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPlayers.map((player) => (
              <div
                key={player._id}
                onClick={() => setSelectedPlayer(player)}
                className="p-4 border rounded-lg hover:bg-blue-50 cursor-pointer"
              >
                <p className="font-semibold">{player.playerName}</p>
                <p className="text-sm text-gray-500">{player.fbProfileLink}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Player Details */}
      {selectedPlayer && (
        <div className="mt-6 bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-bold mb-2">
            Player: {selectedPlayer.playerName}
          </h3>
          <p>
            <span className="font-medium">FB Profile: </span>
            <a
              href={selectedPlayer.fbProfileLink}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              {selectedPlayer.fbProfileLink}
            </a>
          </p>
          <p>
            <span className="font-medium">Page: </span>
            {selectedPlayer.pageName}
          </p>
          <p>
            <span className="font-medium">Source: </span>
            {selectedPlayer.sourceMethod}
          </p>
          <p>
            <span className="font-medium">Agents: </span>
            {selectedPlayer.agents.join(", ")}
          </p>
          <p>
            <span className="font-medium">Free Play: </span>
            {selectedPlayer.freePlay ? "Yes" : "No"}
          </p>
          <p>
            <span className="font-medium">Games: </span>
            {selectedPlayer.game.join(", ")}
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
