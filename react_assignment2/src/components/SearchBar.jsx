// src/components/SearchBar.jsx
export default function SearchBar({ value, onChange, games }) {
  const suggestions = games
    .filter(
      (g) =>
        g.title.toLowerCase().includes(value.toLowerCase()) && value.length > 0
    )
    .slice(0, 5);

  return (
    <div className="relative w-full md:w-1/2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search game title..."
        className="w-full border border-gray-300 rounded-lg p-2"
      />
      {suggestions.length > 0 && (
        <ul className="absolute bg-white border w-full z-10 rounded-md mt-1 shadow">
          {suggestions.map((s, i) => (
            <li
              key={i}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => onChange(s.title)}
            >
              {s.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
