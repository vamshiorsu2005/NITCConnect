import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-blue-800">
              NITCConnect
            </Link>
          </div>
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium">Home</Link>
            <Link to="/marketplace" className="px-3 py-2 rounded-md text-sm font-medium">Marketplace</Link>
            <Link to="/lost-found" className="px-3 py-2 rounded-md text-sm font-medium">Lost & Found</Link>
            <Link to="/events" className="px-3 py-2 rounded-md text-sm font-medium">Events</Link>
            <Link to="/admin" className="px-3 py-2 rounded-md text-sm font-medium">Admin</Link>
            <Link to="/login" className="px-3 py-2 rounded-md text-sm font-medium border border-blue-700 text-blue-700 hover:bg-blue-50">Login</Link>
          </div>
          {/* mobile menu toggle could go here */}
        </div>
      </div>
    </nav>
  );
}
