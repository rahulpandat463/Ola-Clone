import React from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import Home from "./components/Home";
import { BrowserRouter as Router } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import BookRide from "./components/BookRide";

const App = () => {
  return (
    <Router>
      <div>
        {/* <div className="bg-black w-[50%] h-16"> */}
          <Routes>
            <Route path="/" element={<Navbar />} />
          </Routes>
          {/* <Home></Home> */}
          <Routes>
            <Route path="/book-ride" element={<BookRide />} />
          </Routes>
        {/* </div> */}
      </div>
    </Router>
  );
};

export default App;
