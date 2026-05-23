export default function Header({
  darkMode,
  onToggleDarkMode,
}) {
  return (
    <header className="flex justify-between items-center px-8 py-6">
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
        GitHub Pulse
      </h1>

      <button
        onClick={onToggleDarkMode}
        className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:scale-105 transition-all duration-300"
      >
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>
    </header>
  );
}