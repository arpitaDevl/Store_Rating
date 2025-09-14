"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link"; // assuming you are using Next.js

interface Store {
    id: number;
    name: string;
    email: string;
    address: string;
    owner_id?: number;
    created_at: string;
}

interface Rating {
    id: number;
    user_name?: string;
    rating: number;
    comment?: string;
    created_at: string;
}

export default function StoresPage() {
    const [stores, setStores] = useState<Store[]>([]);
    const [filteredStores, setFilteredStores] = useState<Store[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [selectedStore, setSelectedStore] = useState<Store | null>(null);
    const [ratings, setRatings] = useState<Rating[]>([]);
    const [ratingsLoading, setRatingsLoading] = useState(false);
    const [selectedRating, setSelectedRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [submitLoading, setSubmitLoading] = useState(false);

    const user_id = 1; // replace with actual logged-in user_id

    useEffect(() => {
        const fetchStores = async () => {
            try {
                const res = await axios.get("http://localhost:5000/stores/get-all-stores");
                setStores(res.data.data || []);
                setFilteredStores(res.data.data || []);
            } catch (err) {
                console.error("Error fetching stores:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStores();
    }, []);

    useEffect(() => {
        const filtered = stores.filter((store) =>
            store.name.toLowerCase().includes(search.toLowerCase()) ||
            store.email.toLowerCase().includes(search.toLowerCase()) ||
            store.address.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredStores(filtered);
    }, [search, stores]);

    const openRatingsModal = async (store: Store) => {
        setSelectedStore(store);
        setRatingsLoading(true);
        try {
            const res = await axios.get(`http://localhost:5000/stores/get-store-all-ratings`, {
                params: { store_id: store.id }
            });
            setRatings(res.data.data || []);
        } catch (err) {
            console.error("Error fetching ratings:", err);
        } finally {
            setRatingsLoading(false);
        }
    };

    const closeModal = () => {
        setSelectedStore(null);
        setRatings([]);
        setSelectedRating(0);
        setHoverRating(0);
    };

    const submitRating = async () => {
        if (!selectedStore || selectedRating === 0) return;

        setSubmitLoading(true);
        try {
            const res = await axios.post(`http://localhost:5000/stores/ratings`, {
                rating: selectedRating,
                store_id: selectedStore.id,
                user_id,
            });
            setRatings((prev) => [res.data.data.rating, ...prev]);
            setSelectedRating(0);
            alert(res.data.message);
        } catch (err: any) {
            console.error("Failed to submit rating:", err);
            alert(err.response?.data?.message || "Failed to submit rating");
        } finally {
            setSubmitLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-gray-100">
            {/* Header */}
            <header className="bg-white shadow-md p-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-blue-600">Store Dashboard</h1>
                <nav className="space-x-4">
                    <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
                    <Link href="/stores" className="text-gray-700 hover:text-blue-600 font-semibold">Stores</Link>
                </nav>
            </header>

            <main className="p-6">
                <h2 className="text-4xl font-bold mb-6 text-center text-black">All Stores</h2>

                {/* Search input */}
                <div className="mb-4 w-full flex justify-center">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, email, or address..."
                        className="w-full max-w-md p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="w-full bg-white border border-gray-300 rounded-2xl shadow-xl overflow-auto">
                    {loading ? (
                        <p className="text-center text-gray-500 p-4">Loading...</p>
                    ) : filteredStores.length ? (
                        <ul>
                            {filteredStores.map((store) => (
                                <li
                                    key={store.id}
                                    className="flex flex-col p-4 border-b last:border-none hover:bg-gray-50 transition cursor-pointer"
                                    onClick={() => openRatingsModal(store)}
                                >
                                    <p className="font-semibold text-black text-lg">{store.name}</p>
                                    <p className="text-gray-700">{store.email}</p>
                                    <p className="text-gray-500 italic">{store.address}</p>
                                    <p className="text-gray-400 text-sm mt-1">
                                        Created At: {new Date(store.created_at).toLocaleString()}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-center text-gray-500 p-4">No stores found</p>
                    )}
                </div>
            </main>

            {/* Popup Modal */}
            {selectedStore && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 z-50">
                    <div className="bg-white w-full max-w-2xl p-6 rounded-2xl shadow-xl relative">
                        <button
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl font-bold"
                            onClick={closeModal}
                        >
                            ×
                        </button>
                        <h2 className="text-2xl font-bold mb-4">{selectedStore.name}</h2>

                        {/* Submit Rating */}
                        <div className="mb-4">
                            <p className="font-semibold mb-2">Submit Your Rating:</p>
                            <div className="flex items-center mb-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setSelectedRating(star)}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                        className={`text-3xl transition-colors ${(hoverRating || selectedRating) >= star ? "text-yellow-400" : "text-gray-300"
                                            }`}
                                    >
                                        ★
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={submitRating}
                                disabled={submitLoading || selectedRating === 0}
                                className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition disabled:opacity-50"
                            >
                                {submitLoading ? "Submitting..." : "Submit"}
                            </button>
                        </div>

                        {/* Ratings List */}
                        <div>
                            <h3 className="text-xl font-semibold mb-3">All Ratings</h3>
                            {ratingsLoading ? (
                                <p className="text-gray-500">Loading ratings...</p>
                            ) : ratings.length === 0 ? (
                                <p className="text-gray-500">No ratings yet.</p>
                            ) : (
                                <ul className="max-h-80 overflow-auto">
                                    {ratings.map((r) => (
                                        <li key={r.id} className="border-b last:border-none py-2 flex flex-col">
                                            <div className="flex items-center mb-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <span
                                                        key={star}
                                                        className={`text-lg ${star <= r.rating ? "text-yellow-400" : "text-gray-300"}`}
                                                    >
                                                        ★
                                                    </span>
                                                ))}
                                            </div>
                                            {r.comment && <p className="text-gray-700">{r.comment}</p>}
                                            <p className="text-gray-400 text-sm mt-1">
                                                {r.user_name || "Anonymous"} — {new Date(r.created_at).toLocaleString()}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
