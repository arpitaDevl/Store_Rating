  "use client";
  import { useState } from "react";
  import axios from "axios";

  export default function FormPage() {
    return (
      <div className="min-h-screen flex flex-col md:flex-row gap-10 items-start justify-center p-6">
        <UserForm />
        <StoreForm />
      </div>
    );
  }

  // ------------------ USER FORM ------------------
  function UserForm() {
    const [form, setForm] = useState({
      name: "",
      email: "",
      password: "",
      address: "",
      role: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        const response = await axios.post("http://localhost:5000/auth/register", form);
        alert(`✅ User Registered: ${JSON.stringify(response.data, null, 2)}`);
      } catch (error: any) {
        console.error("❌ Error registering user:", error);
        alert("User registration failed. Try again.");
      }
    };

    return (
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-300"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">User Registration</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="border border-gray-400 focus:border-black focus:ring focus:ring-gray-300 focus:outline-none p-3 w-full mb-4 rounded-lg"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          className="border border-gray-400 focus:border-black focus:ring focus:ring-gray-300 focus:outline-none p-3 w-full mb-4 rounded-lg"
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border border-gray-400 focus:border-black focus:ring focus:ring-gray-300 focus:outline-none p-3 w-full mb-4 rounded-lg"
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          className="border border-gray-400 focus:border-black focus:ring focus:ring-gray-300 focus:outline-none p-3 w-full mb-4 rounded-lg"
          onChange={handleChange}
        />

        <select
          name="role"
          className="border border-gray-400 focus:border-black focus:ring focus:ring-gray-300 focus:outline-none p-3 w-full mb-6 rounded-lg"
          onChange={handleChange}
        >
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="manager">Manager</option>
        </select>

        <button className="bg-black text-white font-semibold px-4 py-3 rounded-lg w-full hover:bg-gray-800 transition">
          Register User
        </button>
      </form>
    );
  }

  // ------------------ STORE FORM ------------------
  function StoreForm() {
    const [form, setForm] = useState({
      name: "",
      email: "",
      address: "",
      owner_id: 1, // 🔹 Replace with logged-in user id
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        const response = await axios.post("http://localhost:5000/store/create-store", form);
        alert(`✅ Store Created: ${JSON.stringify(response.data, null, 2)}`);
      } catch (error: any) {
        console.error("❌ Error creating store:", error);
        alert("Store creation failed. Try again.");
      }
    };

    return (
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-300"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">Store Registration</h2>

        <input
          type="text"
          name="name"
          placeholder="Store Name"
          className="border border-gray-400 focus:border-black focus:ring focus:ring-gray-300 focus:outline-none p-3 w-full mb-4 rounded-lg"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Store Email"
          className="border border-gray-400 focus:border-black focus:ring focus:ring-gray-300 focus:outline-none p-3 w-full mb-4 rounded-lg"
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          placeholder="Store Address"
          className="border border-gray-400 focus:border-black focus:ring focus:ring-gray-300 focus:outline-none p-3 w-full mb-6 rounded-lg"
          onChange={handleChange}
        />
      <input
          type="email"
          name="store_owner_email"
          placeholder="store owner email"
          className="border border-gray-400 focus:border-black focus:ring focus:ring-gray-300 focus:outline-none p-3 w-full mb-6 rounded-lg"
          onChange={handleChange}
        />
        <button className="bg-black text-white font-semibold px-4 py-3 rounded-lg w-full hover:bg-gray-800 transition">
          Create Store
        </button>
      </form>
    );
  }
