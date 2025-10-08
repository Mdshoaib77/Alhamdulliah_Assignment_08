// import React, { useEffect, useState } from 'react'

// const allApps = () => {
//     const [apps,setApps] = useState([]);
//     useEffect(()=>{
//         fetch("appsData.json")
//         .then(res=>res.json())
//         .then()
//     },[])
// }
// const TrendingApps = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default TrendingApps

import React, { useEffect, useState } from "react";
import { FaStar, FaDownload } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const TrendingApps = () => {
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/appsData.json")
      .then((res) => res.json())
      .then((data) => setApps(data))
      .catch((error) => console.error("Error loading app data:", error));
  }, []);

  return (
    <section className="py-16 bg-[#F8F9FB]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-3">
          Trending Apps
        </h2>
        <p className="text-center text-gray-500 mb-12">
          Explore All Trending Apps on the Market developed by us
        </p>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {apps.slice(0, 8).map((app) => (
            <div
              key={app.id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition cursor-pointer text-left"
              onClick={() => navigate(`/app/${app.id}`)}
            >
              <div className="w-full h-40 bg-gray-100 rounded-md overflow-hidden mb-4">
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-md font-semibold text-gray-800 truncate">
                {app.title}
              </h3>

              <div className="flex justify-between items-center mt-2 text-sm">
                <span className="flex items-center gap-1 text-green-600">
                  <FaDownload /> {Math.round(app.downloads / 1000000)}M
                </span>
                <span className="flex items-center gap-1 text-orange-500">
                  <FaStar /> {app.ratingAvg}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Show All Button */}
        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/all-apps")}
            className="px-6 py-2 bg-[#7B3AED] text-white rounded-lg hover:bg-[#6429cc] transition"
          >
            Show All
          </button>
        </div>
      </div>
    </section>
  );
};

export default TrendingApps;
