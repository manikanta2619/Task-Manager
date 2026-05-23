export default function SearchBar({
  username,
  setUsername,
  handleSearch,
}) {
  return (
    <div className="bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-[28px] p-6 shadow-sm">
      <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3">
        GitHub username
      </label>

      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="e.g. facebook"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="flex-1 px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-violet-400"
        />

        <button
          onClick={handleSearch}
          className="px-10 py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-400/30 hover:opacity-90 transition-all"
        >
          Search
        </button>
      </div>
    </div>
  );
}