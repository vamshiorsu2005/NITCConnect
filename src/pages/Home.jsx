import { Link } from "react-router-dom";

export default function Home() {
  const featured = [
    { title: "Marketplace", desc: "Buy, sell, or exchange items", link: "/marketplace" },
    { title: "Lost & Found", desc: "Report or reclaim items", link: "/lost-found" },
    { title: "Events", desc: "See upcoming campus events", link: "/events" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to NITCConnect</h1>
          <p className="text-xl mb-8">
            Your one-stop platform for campus life — community, resources, and connection.
          </p>
          <Link to="/login" className="inline-block bg-white text-blue-800 px-6 py-3 rounded-md text-lg font-semibold hover:bg-gray-100">
            Get Started
          </Link>
        </div>
      </div>

      {/* Featured Cards */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {featured.map((f, i) => (
          <Link
            key={i}
            to={f.link}
            className="block bg-white rounded-lg shadow hover:shadow-lg transition p-6"
          >
            <h3 className="text-2xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </Link>
        ))}
      </div>

      {/* More content or previews can go here */}
    </div>
  );
}
