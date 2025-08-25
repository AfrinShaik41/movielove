import { Star, Play, Heart, Share2, HeartOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

interface MovieCardProps {
  id: string;
  title: string;
  year: string;
  rating: number;
  poster: string;
  genre: string;
}

const MovieCard = ({ id, title, year, rating, poster, genre }: MovieCardProps) => {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist, user } = useApp();
  const inWatchlist = isInWatchlist(id);

  const handleWatchlistToggle = () => {
    if (!user.isLoggedIn) {
      toast.error("Please login to add movies to your watchlist");
      return;
    }

    if (inWatchlist) {
      removeFromWatchlist(id);
      toast.success("Removed from watchlist");
    } else {
      addToWatchlist(id);
      toast.success("Added to watchlist");
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${title} (${year})`,
        text: `Check out ${title} on CineConnect!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${title} (${year}) - ${window.location.href}`);
      toast.success("Link copied to clipboard");
    }
  };
  return (
    <Card className="group relative overflow-hidden bg-gradient-card hover:shadow-cinema-card transition-all duration-300 hover:scale-105 cursor-pointer">
      <div className="aspect-[2/3] relative overflow-hidden">
        <img 
          src={poster} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-blue/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-cinema-gold fill-current" />
                <span className="text-sm font-medium text-foreground">{rating}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="w-8 h-8 p-0"
                  onClick={handleWatchlistToggle}
                >
                  {inWatchlist ? (
                    <HeartOff className="w-4 h-4 text-cinema-gold" />
                  ) : (
                    <Heart className="w-4 h-4" />
                  )}
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="w-8 h-8 p-0"
                  onClick={handleShare}
                >
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Button size="sm" className="w-full bg-cinema-gold hover:bg-cinema-gold/80 text-cinema-blue font-medium">
              <Play className="w-4 h-4 mr-1" />
              Watch
            </Button>
          </div>
        </div>

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button size="lg" className="bg-cinema-gold/20 hover:bg-cinema-gold/30 backdrop-blur-sm border border-cinema-gold/50">
            <Play className="w-6 h-6 text-cinema-gold" />
          </Button>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-cinema-gold transition-colors">
            {title}
          </h3>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{year}</span>
            <span className="px-2 py-1 bg-cinema-overlay rounded-full text-xs">
              {genre}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MovieCard;