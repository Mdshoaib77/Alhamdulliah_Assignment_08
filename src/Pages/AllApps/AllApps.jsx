import React, { useState } from "react";
import { FaDownload, FaStar } from "react-icons/fa";

const appsData = [
  {
    id: 1,
    image:
      "data:image/webp;base64,UklGRpoXAABXRUJQVlA4II4XAADwdQCdASo0AZ4BPp1KoEylpCMlovJp4LATiWdu/...",
    title: "Forest: Focus For Productivity",
    companyName: "SeekrTech",
    description: "Stay focused and plant virtual trees while working.",
    size: 150,
    reviews: 21000,
    ratingAvg: 4.8,
    downloads: 9000000,
  },
  {
    id: 2,
    image:
      "https://play-lh.googleusercontent.com/6yT8JfjY4ESEu69QpxHxjhyVhIoPgpbol1t4hEgfiBcGP0gy35ez0NvxyARrq5VPcGU",
    title: "SmPlan: ToDo List With Reminder",
    companyName: "SmartSoft",
    description: "A smart way to plan your daily tasks efficiently.",
    size: 110,
    reviews: 15800,
    ratingAvg: 4.7,
    downloads: 7500000,
  },
  {
    id: 3,
    image: "https://i.ibb.co/qYfR0n6/flip.png",
    title: "FLIP - Focus Timer For Study",
    companyName: "Rinasoft",
    description: "Boost study focus with smart Pomodoro sessions.",
    size: 180,
    reviews: 22000,
    ratingAvg: 4.9,
    downloads: 8500000,
  },
  {
    id: 4,
    image: "https://i.ibb.co/6FDVw2v/pomocat.png",
    title: "Pomocat - Cute Pomodoro Timer",
    companyName: "CatDev",
    description: "Adorable cats motivate your productivity.",
    size: 130,
    reviews: 12500,
    ratingAvg: 4.6,
    downloads: 5600000,
  },
  {
    id: 5,
    image: "https://i.ibb.co/KbZs5rL/timeplanner.png",
    title: "Time Planner: Schedule & Tasks",
    companyName: "DreamTeam",
    description: "Organize your time like a pro.",
    size: 145,
    reviews: 18000,
    ratingAvg: 4.8,
    downloads: 6300000,
  },
  {
    id: 6,
    image: "https://i.ibb.co/6RDyzvv/morninghabits.png",
    title: "Morning Habits - Daily Routine",
    companyName: "WellMind",
    description: "Build positive habits and boost productivity.",
    size: 170,
    reviews: 20000,
    ratingAvg: 4.9,
    downloads: 7200000,
  },
  {
    id: 7,
    image: "https://i.ibb.co/XWMWmFn/focusplant.png",
    title: "Focus Plant: Pomodoro Forest",
    companyName: "Shikudo",
    description: "Grow plants while focusing on your goals.",
    size: 120,
    reviews: 19000,
    ratingAvg: 4.8,
    downloads: 8000000,
  },
  {
    id: 8,
    image: "https://i.ibb.co/9ZtNR9B/alarmy.png",
    title: "Alarmy - Alarm Clock & Sleep",
    companyName: "Delight Room",
    description: "Wake up smarter with Alarmy challenges.",
    size: 100,
    reviews: 23000,
    ratingAvg: 4.9,
    downloads: 9500000,
  },
  {
    "id": 9,
    "title": "ToDo Master - Tasks & Planner",
    "image": "https://i.ibb.co/8XGjXQs/clockify.png",
    "downloads": 6100000,
    "ratingAvg": 4.7
  },
  {
    "id": 10,
    "title": "Notion - Notes & Docs",
    "image": "https://i.ibb.co/Z1Pmsfj/focustodo.png",
    "downloads": 11000000,
    "ratingAvg": 4.9
  },
  {
    "id": 11,
    "title": "Evernote - Notes Organizer",
    "image": "https://i.ibb.co/2ypk0b2/trello.png",
    "downloads": 7000000,
    "ratingAvg": 4.6
  },
  {
    "id": 12,
    "title": "Habitica - Gamify Your Tasks",
    "image": "https://i.ibb.co/wdh2dYk/asana.png",
    "downloads": 5000000,
    "ratingAvg": 4.7
  },
  {
    "id": 13,
    "title": "Clockify - Time Tracker",
    "image": "https://i.ibb.co/qYfR0n6/flip.png",
    "downloads": 6000000,
    "ratingAvg": 4.8
  },
  {
    "id": 14,
    "title": "Focus To-Do: Pomodoro Timer",
    "image": "https://i.ibb.co/KbZs5rL/timeplanner.png",
    "downloads": 6800000,
    "ratingAvg": 4.7
  },
  {
    "id": 15,
    "title": "Trello - Project Management",
    "image": "https://i.ibb.co/6FDVw2v/pomocat.png",
    "downloads": 10500000,
    "ratingAvg": 4.8
  },
  {
    "id": 16,
    "title": "Asana - Work Manager",
    "image": "https://i.ibb.co/9ZtNR9B/alarmy.png",
    "downloads": 12000000,
    "ratingAvg": 4.9
  },
];

const AllApps = () => {
  const [search, setSearch] = useState("");

  const filteredApps = appsData.filter((app) =>
    app.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-6 md:px-16 lg:px-24 py-10 bg-[#f9fafb] min-h-screen">
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Our All Applications
        </h1>
        <p className="text-gray-500 mt-2">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      {/* Top Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-lg font-semibold text-gray-800">
          ({filteredApps.length}) Apps Found
        </h2>

        <input
          type="text"
          placeholder="Search Apps"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-64 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredApps.map((app) => (
          <div
            key={app.id}
            className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all p-3"
          >
            {/* Image */}
            <div className="h-40 flex items-center justify-center">
              <img
                src={app.image}
                alt={app.title}
                className="h-full object-contain"
              />
            </div>

            {/* Info */}
            <div className="mt-3">
              <h3 className="text-lg font-semibold text-gray-900">
                {app.title}
              </h3>
              <p className="text-sm text-gray-500">{app.companyName}</p>
              <p className="text-sm text-gray-600 mt-1">{app.description}</p>

              {/* Stats */}
              <div className="flex items-center justify-between mt-3 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <FaStar className="text-yellow-400" /> {app.ratingAvg}
                </span>
                <span className="flex items-center gap-1">
                  <FaDownload className="text-purple-500" />{" "}
                  {(app.downloads / 1000000).toFixed(1)}M+
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllApps;
