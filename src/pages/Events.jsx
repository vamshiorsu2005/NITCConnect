export default function Events() {
  const events = [
    { title: "Tech Fest", date: "25 Oct 2025" },
    { title: "Hackathon", date: "12 Nov 2025" },
    { title: "Cultural Night", date: "5 Dec 2025" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Campus Events</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((e, i) => (
          <div key={i} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
            <h3 className="text-2xl font-semibold">{e.title}</h3>
            <p className="mt-2 text-gray-600">{e.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
