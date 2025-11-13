// import Navbar from "./Navbar";
// import './App.css';
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
    <div className="w-full mt-8 flex flex-col items-center justify-center">
    <div className="home mt-30 flex flex-col items-center justify-center">
      <h1 className="text-red-500 font-[600] text-6xl">Get a ride in minute</h1>
      <p className="mt-10 text-xl" >Where you need to go, we've got you covered.</p>
      <div className="px-3 py-2 bg-black text-white rounded-[5px] mt-5"> <Link to={'/book-ride'}>Book a ride</Link></div>
    </div>
    </div>
    </>
  );
}

export default Home;