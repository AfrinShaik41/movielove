import MovieCard from "./MovieCard";
import { moviesData, Movie } from "@/data/movies";
import { useApp } from "@/context/AppContext";
import { useMemo } from "react";

const MovieGrid = () => {
  const { searchQuery, selectedGenre, selectedRating, selectedYear } = useApp();

  const filteredMovies = useMemo(() => {
    return moviesData.filter((movie) => {
      // Search filter
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           movie.genre.toLowerCase().includes(searchQuery.toLowerCase());

      // Genre filter
      const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre;

      // Rating filter
      let matchesRating = true;
      if (selectedRating !== 'All') {
        const ratingThreshold = parseFloat(selectedRating.replace('+', ''));
        matchesRating = movie.rating >= ratingThreshold;
      }

      // Year filter
      let matchesYear = true;
      if (selectedYear !== 'All') {
        const movieYear = parseInt(movie.year);
        switch (selectedYear) {
          case '2010s':
            matchesYear = movieYear >= 2010 && movieYear < 2020;
            break;
          case '2000s':
            matchesYear = movieYear >= 2000 && movieYear < 2010;
            break;
          case '1990s':
            matchesYear = movieYear >= 1990 && movieYear < 2000;
            break;
          case '1970s':
            matchesYear = movieYear >= 1970 && movieYear < 1980;
            break;
        }
      }

      return matchesSearch && matchesGenre && matchesRating && matchesYear;
    });
  }, [searchQuery, selectedGenre, selectedRating, selectedYear]);

  return (
    <section className="py-16 bg-cinema-blue">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {searchQuery || selectedGenre !== 'All' || selectedRating !== 'All' || selectedYear !== 'All' 
              ? `Movies (${filteredMovies.length} found)` 
              : 'Trending Now'
            }
          </h2>
          <p className="text-muted-foreground text-lg">
            {searchQuery || selectedGenre !== 'All' || selectedRating !== 'All' || selectedYear !== 'All'
              ? 'Filtered results based on your criteria'
              : 'The most popular movies this week'
            }
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredMovies.length > 0 ? (
            filteredMovies.map((movie) => (
              <MovieCard key={movie.id} {...movie} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground text-lg">
                No movies found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MovieGrid;