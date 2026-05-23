export default function RepositoriesList({
  repositories,
}) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
        Top repositories
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repositories.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-[24px] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <h3 className="text-lg font-bold text-violet-600">
              {repo.name}
            </h3>

            <p className="mt-3 text-slate-600 dark:text-slate-300 min-h-[70px]">
              {repo.description || "No description"}
            </p>

            <div className="flex justify-between mt-6 text-sm text-slate-500">
              <span>
                ⭐ {repo.stargazers_count}
              </span>

              <span>
                {repo.language || "Unknown"}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}