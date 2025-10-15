import React, { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [keyword, setKeyword] = useState("");
  const [repos, setRepos] = useState([]);
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!keyword) {
      toast.error("Please enter a keyword");
      return;
    }

    setLoading(true);
    try {
      const res = await api.get(`/github/search/${keyword}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRepos(res.data.data);
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to fetch repositories";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFavorite = async (repo) => {
    if (!token) {
      toast.error("Please login to add favorites");
      return;
    }

    try {
      const res = await api.post(
        "/favorite/create",
        {
          repoId: repo.repoId,
          name: repo.name,
          url: repo.url,
          stars: repo.stars,
          language: repo.language,
          description: repo.description,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        toast.success(`Added "${repo.name}" to favorites`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add favorite");
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">GitHub Repository Search</h1>

      <form onSubmit={handleSearch} className="flex mb-6">
        <input
          type="text"
          placeholder="Enter keyword..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="flex-grow border p-2 rounded-l"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600"
        >
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((repo) => (
          <div key={repo.repoId} className="border p-4 rounded shadow">
            <h2 className="font-bold text-lg">{repo.name}</h2>
            <p className="text-sm mb-1">
              {repo.description || "No description"}
            </p>
            <p className="text-xs mb-1">
              ⭐ {repo.stars} | {repo.language || "N/A"}
            </p>
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 text-sm underline mb-2 block"
            >
              View on GitHub
            </a>
            <button
              onClick={() => handleAddFavorite(repo)}
              className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
            >
              ⭐ Add to Favorites
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
