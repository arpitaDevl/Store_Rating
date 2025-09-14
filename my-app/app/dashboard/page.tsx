"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function DashboardPage() {
  const [users, setUsers] = useState("0");
  const [rating, setRating] = useState(0);
  const [stores, setStores] = useState(0);

  useEffect(() => {
    const getData = async () => {
      const data = await axios.get("http://localhost:5000/admin/tota-data");
      setUsers(data.data.data.data.totalUsers);
      setRating(data.data.data.data.totalRatings);
      setStores(data.data.data.data.totalStores);
    };
    getData();
  }, []);

  return (
    <div className="p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        📊 Dashboard Overview
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard title="Users" value={users} subtitle="Total registered users" />
        <StatCard title="Ratings" value={rating} subtitle="Overall ratings" />
        <StatCard title="Stores" value={stores} subtitle="Available stores" />
      </div>

      {/* Lists Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ListPage />
        <UsersListPage />
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle }) {
  return (
    <div className="p-6 bg-white shadow-md rounded-xl text-center hover:shadow-lg transition">
      <h2 className="text-lg font-semibold text-gray-600">{title}</h2>
      <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
      <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
    </div>
  );
}

/* ---------------- STORES LIST ---------------- */
function ListPage() {
  const [filter, setFilter] = useState({ type: "", query: "" });
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/admin/stores");
        setItems(res.data.data.stores);
      } catch (err) {
        console.error("Error fetching stores:", err);
      }
    };
    getData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  const filtered = items.filter((store) => {
    const query = filter.query.toLowerCase();
    if (filter.type === "store") {
      return store.name.toLowerCase().includes(query);
    }
    if (filter.type === "user") {
      return store.email.toLowerCase().includes(query);
    }
    if (filter.type === "address") {
      return store.address.toLowerCase().includes(query);
    }
    return (
      store.name.toLowerCase().includes(query) ||
      store.email.toLowerCase().includes(query) ||
      store.address.toLowerCase().includes(query)
    );
  });

  return (
    <div className="p-6 bg-gray-50 rounded-xl shadow-inner">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">🏬 Stores List</h2>

      {/* Filter */}
      <div className="flex gap-3 mb-6 bg-white p-4 shadow rounded-xl items-center">
        <select
          name="type"
          className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          onChange={handleChange}
        >
          <option value="">Filter By</option>
          <option value="store">Store Name</option>
          <option value="user">Email</option>
          <option value="address">Address</option>
        </select>
        <input
          type="text"
          name="query"
          placeholder="🔍 Search..."
          className="border border-gray-300 p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-black"
          onChange={handleChange}
        />
      </div>

      {/* List */}
      <ul className="bg-white rounded-xl shadow divide-y divide-gray-200">
        {filtered.length ? (
          filtered.map((store, idx) => (
            <li
              key={idx}
              className="py-4 px-4 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div>
                <p className="font-semibold text-gray-800">{store.name}</p>
                <p className="text-sm text-gray-500">{store.email}</p>
                <p className="text-sm text-gray-400 italic">{store.address}</p>
              </div>
            </li>
          ))
        ) : (
          <li className="py-4 px-4 text-gray-500 text-center">No results found 🚫</li>
        )}
      </ul>
    </div>
  );
}

/* ---------------- USERS LIST ---------------- */
function UsersListPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [filter, setFilter] = useState({ type: "", query: "" });

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/admin/users");
        setUsers(res.data.data.users); // adjust according to your API response
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    getData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  const filtered = users.filter((user) => {
    const query = filter.query.toLowerCase();
    if (filter.type === "name") {
      return user.name.toLowerCase().includes(query);
    }
    if (filter.type === "email") {
      return user.email.toLowerCase().includes(query);
    }
    if (filter.type === "address") {
      return user.address?.toLowerCase().includes(query);
    }
    return (
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.address?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="p-6 bg-gray-50 rounded-xl shadow-inner">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">👤 Users List</h2>

      {/* Filter */}
      <div className="flex gap-3 mb-6 bg-white p-4 shadow rounded-xl items-center">
        <select
          name="type"
          className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          onChange={handleChange}
        >
          <option value="">Filter By</option>
          <option value="name">Name</option>
          <option value="email">Email</option>
          <option value="address">Address</option>
        </select>
        <input
          type="text"
          name="query"
          placeholder="🔍 Search..."
          className="border border-gray-300 p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-black"
          onChange={handleChange}
        />
      </div>

      {/* List */}
      <ul className="bg-white rounded-xl shadow divide-y divide-gray-200">
        {filtered.length ? (
          filtered.map((user, idx) => (
            <li
              key={idx}
              className="py-4 px-4 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div>
                <p className="font-semibold text-gray-800">{user.name}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
                <p className="text-sm text-gray-400 italic">{user.address}</p>
              </div>
            </li>
          ))
        ) : (
          <li className="py-4 px-4 text-gray-500 text-center">
            No users found 🚫
          </li>
        )}
      </ul>
    </div>
  );
}
