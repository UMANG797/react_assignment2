// src/components/GameList.jsx
import GameCard from "./GameCard";

export default function GameList({ games }) {
  if (games.length === 0) {
    return <p className="text-center mt-10">No games found</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {games.map((game, index) => (
        <GameCard key={index} game={game} />
      ))}
    </div>
  );
}
