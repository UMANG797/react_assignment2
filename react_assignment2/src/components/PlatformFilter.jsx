// src/components/PlatformFilter.jsx
export default function PlatformFilter({ platforms, value, onChange }) {
  return (
    <select
      className="border border-gray-300 rounded-lg p-2 w-full md:w-1/4"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {platforms.map((p, i) => (
        <option key={i} value={p}>
          {p}
        </option>
      ))}
    </select>
  );
}
