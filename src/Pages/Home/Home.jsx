// import React from "react";
// import phoneMockup from "../../assets/hero.png";
// import { FaGooglePlay, FaApple } from "react-icons/fa";

// const Home = () => {
//   return (
//     <div className="bg-[#F8F9FB] text-center">
//       {/* Hero Section */}
//       <section className="pt-16 md:pt-20 px-4">
//         <h1 className="text-3xl md:text-5xl font-bold leading-snug">
//           We Build{" "}
//           <br />
//           <span
//             className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent"
//           >
//             Productive
//           </span>{" "}
//           Apps
//         </h1>
//         <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-base md:text-lg">
//           At HERO.IO, we craft innovative apps designed to make everyday life simpler,
//           smarter, and more exciting. Our goal is to turn your ideas into digital
//           experiences that truly make an impact.
//         </p>

//         {/* App Buttons */}
//         <div className="flex justify-center gap-4 mt-6">
//           <button className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 hover:shadow-md transition">
//             <FaGooglePlay className="text-lg" />
//             <span className="font-medium text-gray-700">Google Play</span>
//           </button>
//           <button className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 hover:shadow-md transition">
//             <FaApple className="text-xl" />
//             <span className="font-medium text-gray-700">App Store</span>
//           </button>
//         </div>

//         {/* Mockup Image */}
//         <div className="relative mt-12 md:mt-16 flex justify-center">
//           <img
//             src={phoneMockup}
//             alt="App Preview"
//             className="w-[250px] md:w-[400px] drop-shadow-2xl"
//           />
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white py-12 md:py-16">
//         <h2 className="text-2xl md:text-3xl font-semibold">
//           Trusted By Millions, Built For You
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 max-w-5xl mx-auto">
//           {/* Stat 1 */}
//           <div>
//         <p className="opacity-90 mt-1">Total Downloads</p>
//             <h3 className="text-4xl font-bold">29.6M</h3>
//             <p className="text-sm mt-2 opacity-80">21% More Than Last Month</p>
//           </div>

//           {/* Stat 2 */}
//           <div>
//               <p className="opacity-90 mt-1">Total Reviews</p>
//             <h3 className="text-4xl font-bold">906K</h3>
//             <p className="text-sm mt-2 opacity-80">46% More Than Last Month</p>
//           </div>

//           {/* Stat 3 */}
//           <div>
//              <p className="opacity-90 mt-1">Active Apps</p>
//             <h3 className="text-4xl font-bold">132+</h3>
//             <p className="text-sm mt-2 opacity-80">31 More Will Launch</p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;

import React from 'react'
import Banner from '../../Components/Banner.jsx/Banner'
import TrendingApps from '../TrendingApps'

const Home = () => {
  return (
    <div>
      <Banner/>
      <TrendingApps/>
    </div>
  )
}

export default Home
