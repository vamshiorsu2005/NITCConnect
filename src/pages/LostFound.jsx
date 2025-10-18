import { useState } from "react";

export default function LostFound() {
  const [reports, setReports] = useState([]);
  const [text, setText] = useState("");

  const addReport = () => {
    if (text.trim()) {
      setReports([...reports, text]);
      setText("");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Lost & Found</h2>
      <div className="flex gap-2 mb-6">
        <input
          className="border p-3 rounded flex-1"
          placeholder="Describe item lost/found"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          onClick={addReport}
          className="bg-blue-700 text-white px-4 py-3 rounded hover:bg-blue-800 transition"
        >
          Submit
        </button>
      </div>
      <ul className="space-y-3">
        {reports.map((r, i) => (
          <li key={i} className="bg-white p-4 rounded shadow">
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}
