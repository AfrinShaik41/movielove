import { useState } from "react";
import { moviesData, genres, ratings, years, Movie } from "../data/movies";
import { useMyList } from "../context/MyListContext";

const Movies = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedRating, setSelectedRating] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const { addToList, myList } = useMyList();

  // 🔹 Filter logic
  const filteredMovies = moviesData.filter((movie) => {
    let genreMatch = selectedGenre === "All" || movie.genre === selectedGenre;
    let ratingMatch =
      selectedRating === "All" ||
      (selectedRating === "9.0+" && movie.rating >= 9.0) ||
      (selectedRating === "8.5+" && movie.rating >= 8.5) ||
      (selectedRating === "8.0+" && movie.rating >= 8.0);

    let yearMatch = true;
    if (selectedYear === "2010s")
      yearMatch = Number(movie.year) >= 2010 && Number(movie.year) < 2020;
    if (selectedYear === "2000s")
      yearMatch = Number(movie.year) >= 2000 && Number(movie.year) < 2010;
    if (selectedYear === "1990s")
      yearMatch = Number(movie.year) >= 1990 && Number(movie.year) < 2000;
    if (selectedYear === "1970s")
      yearMatch = Number(movie.year) >= 1970 && Number(movie.year) < 1980;

    return genreMatch && ratingMatch && yearMatch;
  });

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">🎬 Movies</h1>

      {/* 🔹 Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          className="bg-slate-800 text-white border border-slate-600 p-2 rounded-lg"
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <select
          className="bg-slate-800 text-white border border-slate-600 p-2 rounded-lg"
          value={selectedRating}
          onChange={(e) => setSelectedRating(e.target.value)}
        >
          {ratings.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <select
          className="bg-slate-800 text-white border border-slate-600 p-2 rounded-lg"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      {/* 🔹 Movies Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filteredMovies.map((movie: Movie) => {
          const alreadyInList = myList.some((m) => m.id === movie.id);

          return (
            <div
              key={movie.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-80 object-cover rounded-t-2xl"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-black">
                  {movie.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {movie.year} • {movie.genre}
                </p>
                <p className="text-yellow-600 font-bold">⭐ {movie.rating}</p>
                <p className="text-sm mt-2 text-gray-700 line-clamp-3">
                  {movie.description}
                </p>

                {/* ✅ Add button with duplicate check */}
                <button
                  onClick={() => addToList(movie)}
                  disabled={alreadyInList}
                  className={`mt-3 px-4 py-2 rounded-lg transition ${
                    alreadyInList
                      ? "bg-gray-400 text-white cursor-not-allowed"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {alreadyInList ? "✔ Added" : "➕ Add to My List"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredMovies.length === 0 && (
        <p className="mt-6 text-gray-500">
          No movies found with selected filters.
        </p>
      )}
    </div>
  );
};

export default Movies;
