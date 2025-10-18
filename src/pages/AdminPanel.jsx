export default function AdminPanel() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Admin Panel</h2>
      <p>Here admin can manage Marketplace, Events, Lost & Found, and user data.</p>
      <ul className="list-disc ml-6 mt-4 text-gray-700 space-y-1">
        <li>CRUD operations on listings</li>
        <li>Manage event calendar</li>
        <li>Handle hostel tickets</li>
        <li>Manage club profiles</li>
      </ul>
    </div>
  );
}
