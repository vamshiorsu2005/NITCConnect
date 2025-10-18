import { useState } from "react";

export default function Marketplace() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", desc: "" });

  const addItem = () => {
    if (!form.name || !form.price) return;
    setItems([...items, form]);
    setForm({ name: "", price: "", desc: "" });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Marketplace</h2>
      <div className="space-y-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            placeholder="Item name"
            className="border p-3 rounded w-full"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Price (₹)"
            className="border p-3 rounded w-full"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            placeholder="Description"
            className="border p-3 rounded w-full"
            value={form.desc}
            onChange={(e) => setForm({ ...form, desc: e.target.value })}
          />
        </div>
        <button
          onClick={addItem}
          className="bg-blue-700 text-white px-6 py-3 rounded hover:bg-blue-800 transition"
        >
          Add Item
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <div key={i} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
            <h3 className="text-xl font-semibold">{item.name}</h3>
            <p className="text-blue-700 font-bold mt-2">₹{item.price}</p>
            <p className="mt-2 text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
