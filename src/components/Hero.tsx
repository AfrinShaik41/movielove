import { Play, Info, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cinema.jpg";

const Hero = () => {
  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cinema-blue/90 via-cinema-blue/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-blue/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl space-y-6">
          <div className="space-y-2">
            <h2 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
              Discover Your Next
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                Favorite Movie
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              Explore thousands of movies, get personalized recommendations, and connect with fellow film enthusiasts.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-cinema-blue font-semibold"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Exploring
            </Button>
            <Button 
              variant="secondary" 
              size="lg"
              className="bg-cinema-surface/80 hover:bg-cinema-surface backdrop-blur-sm"
            >
              <Info className="w-5 h-5 mr-2" />
              Learn More
            </Button>
            <Button 
              variant="ghost" 
              size="lg"
              className="text-foreground hover:text-cinema-gold"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Share
            </Button>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-8 pt-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-cinema-gold">10K+</div>
              <div className="text-sm text-muted-foreground">Movies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cinema-gold">5K+</div>
              <div className="text-sm text-muted-foreground">TV Shows</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cinema-gold">50K+</div>
              <div className="text-sm text-muted-foreground">Users</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-cinema-gold rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cinema-gold rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;