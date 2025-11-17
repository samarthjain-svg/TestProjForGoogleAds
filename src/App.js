// const heading = React.createElement(
//   "h2",
//   { id: "headings" },
//   "Hello from react"
// );

// const root = ReactDOM.createRoot(document.getElementById("roots"));
// console.log(root);
// root.render(heading);

// JSX is HTML like syntax basically to merge javascript and html

/**
 * Always the first step of UI
 * Planning - The mock UI
 *
 * majory - 3 Components
 * Header
 * Body
 * Footer
 */

import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
// import About from "./components/About";
import Contact from "./components/Contact";
import Cart from "./components/Cart";
import Error from "./components/Error";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import GoogleAds from "./components/GoogleAds";
import UserContext from "./common/UserContext";
import { Provider } from "react-redux";
import appstore from "./common/redux";
import Items from "./components/Items";
import Formik from "./components/Formik";
// const jsxheading = (
//   <>
//     <h1 id="headings" className="Data">
//       This is a jsx
//     </h1>
//     <h2>Hello</h2>
//   </>
// );

// const FunctionalComponent = () => (
//   <h2>
//     {2 + 2}
//     {jsxheading}
//     <h1>hello</h1>
//     <div>Hello</div>
//   </h2>
// );

const AppLayout = () => {
  const [userName, setUserName] = useState();

  useEffect(() => {
    const data = {
      name: "new Datavssdfdsssa",
    };
    setUserName(data.name);
  }, []);

  return (
    <Provider store={appstore}>
      <UserContext.Provider value={{ loggedIn: userName, setUserName }}>
        <div className="app">
          <UserContext.Provider value={{ loggedIn: "New Data " }}>
            <Header />
          </UserContext.Provider>
          <Outlet />
        </div>
      </UserContext.Provider>
    </Provider>
  );
};

const About = lazy(() => import("./components/About"));
const approuter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <About />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/cart/:id",
        element: <Cart />,
      },
      {
        path: "/item",
        element: <Items />,
      },
      {
        path: "/googleads",
        element: <GoogleAds />,
      },
      {
        path: "/formik",
        element: <Formik />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("roots"));
root.render(<RouterProvider router={approuter} />);
