import React from "react";
import appsData from "../../Data/appsData";

const Apps = () => {
  return (
    <section className="py-16 px-6 text-center bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-[#0f172a]">All Apps</h2>
      <p className="text-gray-500 mt-2">Browse through all our developed apps</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">
        {appsData.map((app) => (
          <div
            key={app.id}
            className="bg-white shadow-sm rounded-xl p-5 hover:shadow-lg transition"
          >
            <div className="w-full h-40 bg-gray-200 rounded-lg mb-4"></div>
            <h3 className="font-semibold text-gray-800">{app.title}</h3>
            <p className="text-gray-500 text-sm mt-1">{app.companyName}</p>
            <div className="flex justify-between items-center mt-3 text-sm">
              <span className="text-green-500">⬇ {app.downloads}M</span>
              <span className="text-orange-400">⭐ {app.ratingAvg}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Apps;
