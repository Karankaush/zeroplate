"use client";
import { useState } from "react";
import axios from "axios";

export default function AddFood() {
  const [form, setForm] = useState({
    foodType: "",
    quantity: "",
    expiryTime: "",
    address: "",
  });

  async function handleAddFood(e) {
    e.preventDefault();
    try {
      const res = await axios.post("/api/food", form);
      if (res.data.success) {
        alert("Food donated successfully 🎉");
        setForm({ foodType: "", quantity: "", expiryTime: "", address: "" });
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  }

  return (
    <div className="flex justify-center mt-10">
      <form
        onSubmit={handleAddFood}
        className="border p-6 rounded-lg shadow-md w-full max-w-md bg-white"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Donate Food</h2>

        {/* Food Type */}
        <div className="mb-3">
          <label className="block font-medium">Food Type</label>
          <input
            type="text"
            value={form.foodType}
            onChange={(e) => setForm({ ...form, foodType: e.target.value })}
            className="w-full border px-3 py-2 rounded-md"
            placeholder="e.g. Rice, Fruits"
            required
          />
        </div>

        {/* Quantity */}
        <div className="mb-3">
          <label className="block font-medium">Quantity (in Kg)</label>
          <input
            type="number"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            className="w-full border px-3 py-2 rounded-md"
            placeholder="e.g. 10"
            required
          />
        </div>

        {/* Expiry Time */}
        <div className="mb-3">
          <label className="block font-medium">Expiry Time</label>
          <input
            type="datetime-local"
            value={form.expiryTime}
            onChange={(e) => setForm({ ...form, expiryTime: e.target.value })}
            className="w-full border px-3 py-2 rounded-md"
            required
          />
        </div>

        {/* Address */}
        <div className="mb-3">
          <label className="block font-medium">Pickup Address</label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full border px-3 py-2 rounded-md"
            placeholder="Enter pickup location"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
