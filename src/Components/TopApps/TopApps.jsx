import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppCard from "./AppCard";
import appsData from "../data/appsData.json";

const TopApps = () => {
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setApps(appsData.slice(0, 8));
  }, []);

  return (
    <section className="bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Trending Apps
        </h2>
        <p className="text-gray-500 mt-2">
          Explore All Trending Apps on the Market developed by us
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
          {apps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>

        <button
          onClick={() => navigate("/all-apps")}
          className="bg-purple-600 text-white px-6 py-2 rounded-lg mt-8 hover:bg-purple-700 transition"
        >
          Show All
        </button>
      </div>
    </section>
  );
};

export default TopApps;
