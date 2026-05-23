import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import UserProfile from "./components/UserProfile";
import RepositoriesList from "./components/RepositoriesList";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import { fetchUser, fetchRepos } from "./services/githubApi";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleSearch = async () => {
    if (!username.trim()) return;

    try {
      setLoading(true);
      setError("");

      const userData = await fetchUser(username);

      let repoData = await fetchRepos(username);

      repoData = repoData
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 6);

      setUser(userData);
      setRepositories(repoData);
    } catch (err) {
      setError("User not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen transition-all duration-300 bg-[linear-gradient(135deg,#f3e8ff_0%,#f8fafc_55%,#d9f7ff_100%)] dark:bg-[linear-gradient(135deg,#020617_0%,#081028_55%,#082f49_100%)]">
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <SearchBar
          username={username}
          setUsername={setUsername}
          handleSearch={handleSearch}
        />

        <div className="mt-10">
          {loading && <LoadingSpinner />}

          {error && <ErrorMessage message={error} />}

          {user && (
            <>
              <UserProfile user={user} />

              <RepositoriesList repositories={repositories} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}