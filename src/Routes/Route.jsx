// import React from 'react'
// import {
//   createBrowserRouter,
// } from "react-router";
// import Root from '../Pages/Root/Root';
// import ErrorPage from '../Pages/ErrorPages/ErrorPage';
// import Home from '../Pages/Home/Home';


// export const router = createBrowserRouter([
//   {
//     path: "/",
//     Component:Root,
//     errorElement:<ErrorPage/>,
//     children: [
//         {
//             index: true,
//             path:"/",
//             Component:Home
//         }
//     ]
//   }
// ]);

import React from 'react'
import {
  createBrowserRouter,
} from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPages/ErrorPage';
import Home from '../Pages/Home/Home';
import AllApps from '../Pages/AllApps/AllApps';  // ⬅️ নতুন পেজ ইম্পোর্ট করুন

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: "/all-apps",       // ⬅️ নতুন route
        Component: AllApps,
      },
    ],
  },
]);
