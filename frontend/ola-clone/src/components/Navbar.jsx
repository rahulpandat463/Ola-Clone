import React from "react";
import { Link } from "react-router-dom";
import Home from "./Home";

const Navbar = () => {
  return (
    <div className="w-full h-screen flex flex-col items-center bg-gray-100">
      <div className="w-[50%] flex flex-col justify-center mt-30">
        <nav className="navbar bg-black flex justify-between items-center px-7 py-4 rounded-[5px] w-full h-full">
          <div>
            <Link to={"/"}>
              <h1 className="text-white text-4xl font-[600]">UberClone</h1>
            </Link>
          </div>
          <div className="navbar__auth btn btn--login text-white text-2xl font-[500]">
            <Link to={"/book-ride"}>book a ride</Link>
          </div>
        </nav>
        <Home />
      </div>
  </div>
  );
};

export default Navbar;
