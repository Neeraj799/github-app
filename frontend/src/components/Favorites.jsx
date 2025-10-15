import React, { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const res = await api.get("/favorite", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFavorites(res.data.data || res.data);
    } catch (err) {
      toast.error("Failed to fetch favorites");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/favorite/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Favorite removed");
      setFavorites((prev) => prev.filter((fav) => fav._id !== id));
    } catch (err) {
      toast.error("Failed to remove favorite");
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Favorites</h1>

      {loading && <p>Loading...</p>}

      {favorites.length === 0 && !loading && <p>No favorites added yet.</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {favorites.map((fav) => (
          <div key={fav._id} className="border p-4 rounded shadow">
            <h2 className="font-bold text-lg">{fav.name}</h2>
            <p className="text-sm mb-1">
              {fav.description || "No description"}
            </p>
            <p className="text-xs mb-1">
              ⭐ {fav.stars} | {fav.language || "N/A"}
            </p>
            <a
              href={fav.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 text-sm underline mb-2 block"
            >
              View on GitHub
            </a>
            <button
              onClick={() => handleDelete(fav._id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
