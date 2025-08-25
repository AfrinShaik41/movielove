import { useApp } from "@/context/AppContext";
import { moviesData } from "@/data/movies";
import MovieCard from "./MovieCard";
import { Button } from "@/components/ui/button";

const WatchlistPage = () => {
  const { watchlist, user } = useApp();

  if (!user.isLoggedIn) {
    return (
      <section className="py-16 bg-cinema-blue">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            My Watchlist
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Please login to view your watchlist
          </p>
        </div>
      </section>
    );
  }

  const watchlistMovies = moviesData.filter(movie => watchlist.includes(movie.id));

  return (
    <section className="py-16 bg-cinema-blue">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            My Watchlist
          </h2>
          <p className="text-muted-foreground text-lg">
            {watchlistMovies.length > 0 
              ? `You have ${watchlistMovies.length} movie${watchlistMovies.length > 1 ? 's' : ''} in your watchlist`
              : 'Your watchlist is empty. Start adding movies!'
            }
          </p>
        </div>

        {watchlistMovies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {watchlistMovies.map((movie) => (
              <MovieCard key={movie.id} {...movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-6">
              Your watchlist is empty. Browse movies and add them to your watchlist!
            </p>
            <Button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-cinema-gold hover:bg-cinema-gold/80 text-cinema-blue"
            >
              Browse Movies
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default WatchlistPage;