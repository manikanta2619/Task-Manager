export default function LoadingSpinner() {
  return (
    <div className="bg-white/60 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-[28px] py-20 mt-8 flex flex-col items-center">
      <div className="w-12 h-12 border-4 border-violet-300 border-t-violet-600 rounded-full animate-spin"></div>

      <p className="mt-5 text-slate-500 dark:text-slate-400">
        Fetching from GitHub...
      </p>
    </div>
  );
}