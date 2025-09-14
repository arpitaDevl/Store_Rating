"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function RatingsDashboardPage() {
    const [ratings, setRatings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ type: "", query: "" });
    const [overall, setOverall] = useState({ totalRatings: 0, avgRating: 0, totalStores: 0 });

    // Fetch ratings
    useEffect(() => {
        const fetchRatings = async () => {
            try {
                const res = await axios.get("http://localhost:5000/stores/get-store-all-ratings", {
                    params: { store_id: 1 }
                });
                console.log(res.data.data);
                const data = res.data.data || [];
                setRatings(data);

                // calculate overall stats
                const totalRatings = data.length;
                const avgRating = totalRatings
                    ? (data.reduce((acc, cur) => acc + cur.rating, 0) / totalRatings).toFixed(2)
                    : 0;
                const totalStores = [...new Set(data.map((r: any) => r.store_id))].length;

                setOverall({ totalRatings, avgRating, totalStores });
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

    const filteredRatings = ratings.filter((item) => {
        const query = filter.query.toLowerCase();
        if (filter.type === "store") return item.store_name.toLowerCase().includes(query);
        if (filter.type === "rating") return item.rating.toString().includes(query);
        return (
            item.store_name.toLowerCase().includes(query) ||
            item.rating.toString().includes(query)
        );
    });

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-start p-8">
            <h1 className="text-3xl font-bold mb-6 text-black">⭐ Ratings Dashboard</h1>

            {/* Overall Stats */}
            <div className="flex gap-6 mb-8 w-full max-w-4xl">
                <StatCard title="Total Ratings" value={overall.totalRatings} />
                <StatCard title="Average Rating" value={overall.avgRating} />
                <StatCard title="Total Stores" value={overall.totalStores} />
            </div>

            {/* Filter */}
            <div className="flex gap-3 mb-6 w-full max-w-4xl">
                <select
                    name="type"
                    value={filter.type}
                    onChange={handleFilterChange}
                    className="border border-gray-300 p-2 rounded-lg flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-black"
                >
                    <option value="">Filter By</option>
                    <option value="store">Store Name</option>
                    <option value="rating">Rating Stars</option>
                </select>
                <input
                    type="text"
                    name="query"
                    placeholder="🔍 Search..."
                    value={filter.query}
                    onChange={handleFilterChange}
                    className="border border-gray-300 p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-black"
                />
            </div>

            {/* Ratings List */}
            <div className="w-full max-w-4xl bg-white border border-gray-300 rounded-2xl shadow-lg">
                {loading ? (
                    <p className="text-center text-gray-500 p-4">Loading...</p>
                ) : filteredRatings.length ? (
                    <ul>
                        {filteredRatings.map((item, idx) => (
                            <li
                                key={idx}
                                className="flex flex-col md:flex-row justify-between items-start md:items-center border-b last:border-none p-4 hover:bg-gray-50 transition"
                            >
                                <div>
                                    <p className="font-semibold text-black">{item.store_name}</p>
                                    {item.message && (
                                        <p className="text-sm text-gray-600 italic">{item.message}</p>
                                    )}
                                </div>
                                <span className="text-gray-700 mt-2 md:mt-0">⭐ {item.rating}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-center text-gray-500 p-4">No ratings found 🚫</p>
                )}
            </div>
        </div>
    );
}

function StatCard({ title, value }: { title: string; value: string | number }) {
    return (
        <div className="flex-1 p-4 bg-white border border-gray-300 rounded-xl text-center shadow-md">
            <h2 className="text-lg font-semibold text-gray-600">{title}</h2>
            <p className="text-2xl font-bold text-black mt-2">{value}</p>
        </div>
    );
}
