export default function UserProfile({ user }) {
  return (
    <div className="bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-[28px] p-8 mt-8 shadow-sm">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-40 h-40 rounded-full border-4 border-violet-500"
        />

        <div className="flex-1">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            {user.name || user.login}
          </h2>

          <p className="text-violet-600 mt-1">
            @{user.login}
          </p>

          <p className="mt-4 text-slate-600 dark:text-slate-300">
            {user.bio || "No bio available"}
          </p>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-4 text-center">
              <h3 className="font-bold text-xl dark:text-white">
                {user.followers}
              </h3>

              <p className="text-slate-500 text-sm">
                Followers
              </p>
            </div>

            <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-4 text-center">
              <h3 className="font-bold text-xl dark:text-white">
                {user.following}
              </h3>

              <p className="text-slate-500 text-sm">
                Following
              </p>
            </div>

            <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-4 text-center">
              <h3 className="font-bold text-xl dark:text-white">
                {user.public_repos}
              </h3>

              <p className="text-slate-500 text-sm">
                Repositories
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}