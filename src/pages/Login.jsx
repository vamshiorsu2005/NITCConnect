import { useState } from "react";

export default function Login() {
  const [cred, setCred] = useState({ email: "", password: "" });

  const login = () => {
    alert(`Logged in as ${cred.email}`);
  };

  return (
    <div className="flex justify-center items-center py-16">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Login to NITCConnect</h2>
        <input
          type="email"
          placeholder="NITC Email"
          className="border p-3 rounded w-full mb-4"
          value={cred.email}
          onChange={(e) => setCred({ ...cred, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-3 rounded w-full mb-6"
          value={cred.password}
          onChange={(e) => setCred({ ...cred, password: e.target.value })}
        />
        <button
          onClick={login}
          className="w-full bg-blue-700 text-white py-3 rounded hover:bg-blue-800 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}
