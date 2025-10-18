export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-3">NITCConnect</h3>
          <p>Empowering campus life at NIT Calicut. Marketplace, events, clubs — all in one place.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/">Home</a></li>
            <li><a href="/marketplace">Marketplace</a></li>
            <li><a href="/lost-found">Lost & Found</a></li>
            <li><a href="/events">Events</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Connect</h3>
          <ul className="space-y-2">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Clubs Directory</a></li>
            <li><a href="#">Admin Portal</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm">
        &copy; {new Date().getFullYear()} NITCConnect. All Rights Reserved.
      </div>
    </footer>
  );
}
