import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white shadow-md">
      <h1 className="text-2xl font-bold text-yellow-400">🎬 MovieApp</h1>
      <div className="flex gap-6">
        <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
        <Link to="/movies" className="hover:text-yellow-400 transition">Movies</Link>
        <Link to="/tvshows" className="hover:text-yellow-400 transition">TV Shows</Link>
        <Link to="/trending" className="hover:text-yellow-400 transition">Trending</Link> {/* ✅ added */}
        <Link to="/mylist" className="hover:text-yellow-400 transition">My List</Link>
      </div>
    </nav>
  );
};

export default Navbar;
