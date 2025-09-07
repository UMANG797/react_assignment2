const GameCard = ({ game }) => {
  return (
    <>
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
        <h2 className="text-lg font-semibold">{game.title}</h2>
        <p className="text-sm text-gray-600">{game.platform}</p>
        <p className="text-sm  textgray-600">{game.genre}</p>
        <p className="mt-1">Score : {game.score}</p>
        {game.editors_choice === "Y" && (
          <span className="innline-block mt-2 bg-blue-500 text-white text-xs px-2 py-1  rounded">
            Editor's Choice
          </span>
        )}
      </div>
    </>
  );
};

export default GameCard;
