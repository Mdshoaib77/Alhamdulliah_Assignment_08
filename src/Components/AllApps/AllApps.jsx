// // import React, { useEffect, useState } from "react";
// // import { FaStar, FaDownload } from "react-icons/fa";
// // import { useNavigate } from "react-router-dom";

// // const AllApps = () => {
// //   const [apps, setApps] = useState([]);
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     fetch("/appsData.json")
// //       .then((res) => res.json())
// //       .then((data) => setApps(data))
// //       .catch((error) => console.error("Error loading app data:", error));
// //   }, []);

// //   return (
// //     <section className="py-16 bg-[#F8F9FB]">
// //       <div className="max-w-7xl mx-auto px-6">
// //         <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-3">
// //           Our All Applications
// //         </h2>
// //         <p className="text-center text-gray-500 mb-12">
// //           Explore All Apps on the Market developed by us. We code for Millions
// //         </p>

// //         {/* Apps Grid */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// //           {apps.map((app) => (
// //             <div
// //               key={app.id}
// //               className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition cursor-pointer text-left"
// //               onClick={() => navigate(`/app/${app.id}`)}
// //             >
// //               <div className="w-full h-40 bg-gray-100 rounded-md overflow-hidden mb-4">
// //                 <img
// //                   src={app.image}
// //                   alt={app.title}
// //                   className="w-full h-full object-cover"
// //                 />
// //               </div>

// //               <h3 className="text-md font-semibold text-gray-800 truncate">
// //                 {app.title}
// //               </h3>

// //               <div className="flex justify-between items-center mt-2 text-sm">
// //                 <span className="flex items-center gap-1 text-green-600">
// //                   <FaDownload /> {Math.round(app.downloads / 1000000)}M
// //                 </span>
// //                 <span className="flex items-center gap-1 text-orange-500">
// //                   <FaStar /> {app.ratingAvg}
// //                 </span>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default AllApps;


// import React, { useEffect, useState } from "react";
// import { FaStar, FaDownload } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// const AllApps = () => {
//   const [apps, setApps] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetch("/appsData.json") // public/appsData.json থেকে ডাটা আসবে
//       .then((res) => res.json())
//       .then((data) => setApps(data))
//       .catch((error) => console.error("Error loading app data:", error));
//   }, []);

//   return (
//     <section className="py-16 bg-[#F8F9FB]">
//       <div className="max-w-7xl mx-auto px-6">
//         <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-3">
//           Our All Applications
//         </h2>
//         <p className="text-center text-gray-500 mb-12">
//           Explore All Apps developed by us. We code for Millions 🚀
//         </p>

//         {/* Apps Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {apps.map((app) => (
//             <div
//               key={app.id}
//               className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition cursor-pointer text-left"
//               onClick={() => navigate(`/app/${app.id}`)}
//             >
//               <div className="w-full h-40 bg-gray-100 rounded-md overflow-hidden mb-4">
//                 <img
//                   src={app.image}
//                   alt={app.title}
//                   className="w-full h-full object-cover"
//                 />
//               </div>

//               <h3 className="text-md font-semibold text-gray-800 truncate">
//                 {app.title}
//               </h3>

//               <div className="flex justify-between items-center mt-2 text-sm">
//                 <span className="flex items-center gap-1 text-green-600">
//                   <FaDownload /> {Math.round(app.downloads / 1000000)}M
//                 </span>
//                 <span className="flex items-center gap-1 text-orange-500">
//                   <FaStar /> {app.ratingAvg}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AllApps;


import React, { useEffect, useState } from "react";
import { FaStar, FaDownload } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AllApps = () => {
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
          Our All Applications
        </h2>
        <p className="text-center text-gray-500 mb-12">
          Explore All Apps developed by us. We code for Millions 🚀
        </p>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {apps.map((app) => (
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
      </div>
    </section>
  );
};

export default AllApps;
