// src/App.jsx
import { useEffect, useState } from "react";
import GameList from "./components/GameList";
import SearchBar from "./components/SearchBar";
import PlatformFilter from "./components/PlatformFilter";

const API_URL =
  "https://s3-ap-southeast-1.amazonaws.com/he-public-data/gamesarena274f2bf.json";

export default function App() {
  const [games, setGames] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("All");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setGames(data.slice(1))); // first row is headers
  }, []);

  const filteredGames = games.filter((g) => {
    const matchesSearch = g.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesPlatform =
      selectedPlatform === "All" || g.platform === selectedPlatform;
    return matchesSearch && matchesPlatform;
  });

  const platforms = [
    "All",
    ...new Set(games.map((g) => g.platform).filter(Boolean)),
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-4">Games Arena</h1>
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
        <SearchBar value={searchTerm} onChange={setSearchTerm} games={games} />
        <PlatformFilter
          platforms={platforms}
          value={selectedPlatform}
          onChange={setSelectedPlatform}
        />
      </div>
      <GameList games={filteredGames} />
    </div>
  );
}
