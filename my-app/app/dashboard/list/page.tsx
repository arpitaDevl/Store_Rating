"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function RatingListPage() {
  const [ratings, setRatings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ name: "", stars: "" });

  // Fetch ratings from backend
  useEffect(() => {
    const fetchRatings = async () => {
      try {
        const response = await axios.get("http://localhost:5000/stores/get-all-ratings");
        setRatings(response.data.data || []);
      } catch (error) {
        console.error("Error fetching ratings:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRatings();
  }, []);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  // Filter ratings based on store name and star rating
  const filteredRatings = ratings.filter((item) => {
    const matchesName = item.store_name.toLowerCase().includes(filter.name.toLowerCase());
    const matchesStars = filter.stars ? item.rating === Number(filter.stars) : true;
    return matchesName && matchesStars;
  });

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="w-full max-w-2xl bg-white border border-gray-300 rounded-2xl shadow-lg p-6">
        <h2 className="text-3xl font-bold mb-6 text-center text-black">Store Ratings</h2>

        {/* Filter Inputs */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            name="name"
            placeholder="Search by store name"
            className="border border-gray-300 p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-black"
            value={filter.name}
            onChange={handleFilterChange}
          />
          <select
            name="stars"
            className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            value={filter.stars}
            onChange={handleFilterChange}
          >
            <option value="">All Stars</option>
            <option value="1">⭐ 1</option>
            <option value="2">⭐ 2</option>
            <option value="3">⭐ 3</option>
            <option value="4">⭐ 4</option>
            <option value="5">⭐ 5</option>
          </select>
        </div>

        {/* Ratings List */}
        <div className="bg-white border border-gray-300 rounded-xl shadow-sm">
          {loading ? (
            <p className="text-center text-gray-500 p-4">Loading...</p>
          ) : filteredRatings.length ? (
            <ul>
              {filteredRatings.map((item, idx) => (
                <li
                  key={idx}
                  className="flex justify-between items-center border-b last:border-none p-4 hover:bg-gray-100 transition"
                >
                  <div>
                    <p className="font-semibold text-black">{item.store_name}</p>
                    {item.message && (
                      <p className="text-sm text-gray-600 italic">{item.message}</p>
                    )}
                  </div>
                  <span className="text-gray-700">⭐ {item.rating}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-500 p-4">No ratings match the filter</p>
          )}
        </div>
      </div>
    </div>
  );
}
