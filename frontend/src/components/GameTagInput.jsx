import { useState } from "react";

const allGames = [
  "Fire Kirin",
  "Game Vault",
  "Cash Machine",
  "Game Room",
  "Panda Master",
  "Ultra Panda",
  "VB Link",
  "YOLO 777",
  "Mafia City",
  "JUWA City",
  "Orion Star",
  "Milky Ways",
  "Cash Frenzy",
  "Vegas Sweep",
];

const GameTagInput = ({ selectedGames, setSelectedGames }) => {
  const [inputValue, setInputValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  //Filter suggestion to those matching input and not already selected
  const filteredSuggestions = allGames.filter(
    (game) =>
      game.toLowerCase().includes(inputValue.toLocaleLowerCase()) &&
      !selectedGames.includes(game)
  );

  const handleAddGame = (gameToAdd) => {
    if (gameToAdd && !selectedGames.includes(gameToAdd)) {
      setSelectedGames([...selectedGames, gameToAdd]);
      setInputValue("");
      setShowSuggestions(false);
    }
  };

  const handleRemoveGame = (gameToRemove) => {
    setSelectedGames(selectedGames.filter((game) => game !== gameToRemove));
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    setShowSuggestions(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddGame(inputValue.trim());
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  return (
    <div className="relative">
      <div className="flex gap-2 mb-2 flex-wrap">
        {selectedGames.map((game) => (
          <div
            key={game}
            className="flex items-center bg-yellow-400 text-black rounded-full px-3 py-1 text-sm"
          >
            <span>{game}</span>
            <button
              type="button"
              onClick={() => handleRemoveGame(game)}
              className="ml-2 font-bold hover:text-red-700"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Input + Add button */}

      <div className="flex">
        <input
          type="text"
          placeholder="Type a game and press Enter or Add"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(true)}
          className="flex-grow p-3 bg-white rounded-l-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          autoComplete="off"
        />
        <button
          type="button"
          onClick={() => handleAddGame(inputValue.trim())}
          className="bg-yellow-500 px-4 rounded-r-lg hover:bg-yellow-400 transition"
        >
          Add
        </button>

        {/* Suggestion dropdown */}
        {showSuggestions && filteredSuggestions.length > 0 && (
          <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow max-h-40 overflow-auto">
            {filteredSuggestions.map((game) => (
              <li
                key={game}
                onClick={() => handleAddGame(game)}
                className="cursor-pointer px-4 py-2 hover:bg-yellow-300"
              >
                {game}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default GameTagInput;
