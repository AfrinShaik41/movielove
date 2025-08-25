import { useState } from "react";
import { tvShowsData, genres, ratings, years } from "../data/tvshows";

const TvShows = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedRating, setSelectedRating] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");

  // 🔹 Filter logic
  const filteredShows = tvShowsData.filter((show) => {
    let genreMatch = selectedGenre === "All" || show.genre === selectedGenre;
    let ratingMatch =
      selectedRating === "All" ||
      (selectedRating === "9.0+" && show.rating >= 9.0) ||
      (selectedRating === "8.5+" && show.rating >= 8.5) ||
      (selectedRating === "8.0+" && show.rating >= 8.0);

    let yearMatch = selectedYear === "All" || String(show.year) === selectedYear;

    return genreMatch && ratingMatch && yearMatch;
  });

  return (
    <div className="p-6">
      {/* 🔹 Title */}
      <h1 className="text-4xl font-bold mb-6 text-purple-600">📺 TV Shows</h1>

      {/* 🔹 Filters (Transparent like Movies) */}
      <div className="flex gap-4 mb-6">
        <select
          className="border border-purple-500 bg-transparent text-purple-600 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          {genres.map((g) => (
            <option key={g} value={g} className="text-black">
              {g}
            </option>
          ))}
        </select>

        <select
          className="border border-purple-500 bg-transparent text-purple-600 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={selectedRating}
          onChange={(e) => setSelectedRating(e.target.value)}
        >
          {ratings.map((r) => (
            <option key={r} value={r} className="text-black">
              {r}
            </option>
          ))}
        </select>

        <select
          className="border border-purple-500 bg-transparent text-purple-600 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          {years.map((y) => (
            <option key={y} value={y} className="text-black">
              {y}
            </option>
          ))}
        </select>
      </div>

      {/* 🔹 Shows Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filteredShows.map((show) => (
          <div
            key={show.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            {/* Poster */}
            <img
              src={show.poster}
              alt={show.title}
              className="w-full h-72 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-900">{show.title}</h2>
              <p className="text-sm text-gray-500">{show.year} • {show.genre}</p>
              <p className="text-lg text-yellow-600 font-bold">⭐ {show.rating}</p>
              <p className="text-sm mt-2 text-gray-700">{show.description}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredShows.length === 0 && (
        <p className="mt-6 text-gray-500">No TV shows found with selected filters.</p>
      )}
    </div>
  );
};

export default TvShows;
