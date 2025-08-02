import React, { useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  Link,
  Outlet,
  createBrowserRouter,
} from "react-router-dom";
import Home from "./Home";
import About from "./NavBar/About";
import Cart from "./NavBar/Cart";
import Error from "./Error";
import Footer from "./Footer";
import Profile from "./Profile";
import Menu from "./Menu";
import Login from "./Login";
import RestaurantMenu from "./RestaurantMenu";
import logo from "../../logo.webp";
import cart from "../../cart.png";
import burgers from "../../burgers.png";
import useOnlineStatus from "../utils/useOnlineStatus";
function Headers() {
  return (
    //There is another way is as 1.Create Browser Router 2.Router Provider 3.Create Hash Router 4.Create Memory Router
    <>
      <div>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="/" element={<Home />}></Route>
            <Route path="/about" element={<About />}></Route>
            <Route path="/cart" element={<Cart />}></Route>
            <Route path="/profile" element={<Profile />}></Route>
            <Route path="/menu" element={<Menu />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="*" element={<Error />}></Route>
            <Route
              path="/restaurant/:resId"
              element={<RestaurantMenu />}
            ></Route>
          </Route>
        </Routes>
      </div>
    </>
  );
}
//Childeren Routet or Outlate
function Layout() {
  return (
    <>
      <Nav />
      <main className="h-[590px] w-full flex items-center justify-center bg-gray-100 shadow-md ">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function Nav() {
  const [login, setLogin] = useState(false);
  const onlineStatus = useOnlineStatus();
  function logStatus() {
    setLogin(!login);
  }
  console.log("render");
  return (
    <>
      <div className="bg-white  p-2 flex items-center justify-between mx-4 md:mx-8 shadow-b-2xl ">
        {/* Logo */}
        <img
          className="w-16 h-16 md:w-24 md:h-24 rounded-full transition-transform hover:scale-110"
          src={logo}
          alt="Logo"
        />

        {/* Search Bar (Full width on mobile) */}

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-6 text-lg font-semibold text-gray-700">
          <Link to="/" className="hover:text-red-500 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-red-500 transition">
            About
          </Link>
          <Link to="/cart" className="relative">
            <img src={cart} className="w-6 h-6 md:w-8 md:h-8" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              3
            </span>
          </Link>
          <div className="relative">
            <Link to="/profile">
              <img
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-red-500 shadow-md hover:shadow-lg transition"
                src={burgers}
                alt="User"
              />
            </Link>
            <div
              className={`absolute top-0 right-0 w-3 h-3 p-2 rounded-full border-2 border-white ${
                onlineStatus ? "bg-green-500" : "bg-red-500"
              }`}
            ></div>
          </div>

          <Link
            to="/menu"
            className="bg-red-500 text-white px-4 py-2 md:px-6 md:py-2 rounded-full hover:bg-red-600 transition"
          >
            Order Now
          </Link>
          <Link to="/login">
            <button
              onClick={logStatus}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-blue-700 transition duration-200"
            >
              {login ? "Login" : "logout"}
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Headers;
