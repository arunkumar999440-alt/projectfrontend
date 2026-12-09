
function Dashboard() {

  const stats = [
    { title: "Total Books", count: 120 },
    { title: "Total Members", count: 45 },
    { title: "Borrowed Books", count: 18 }
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-3xl font-bold text-blue-950">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        {stats.map((item, index) => (

          <div key={index} className="bg-white shadow-md rounded-xl p-6">

            <h2 className="text-gray-500">
              {item.title}
            </h2>

            <p className="text-4xl font-bold text-blue-700 mt-3">
              {item.count}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dashboard;
