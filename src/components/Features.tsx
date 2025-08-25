import { Star, Users, Zap, Heart, Share, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Features = () => {
  const features = [
    {
      icon: Star,
      title: "Smart Recommendations",
      description: "Get personalized movie suggestions based on your viewing history and preferences."
    },
    {
      icon: Users,
      title: "Social Discovery",
      description: "Connect with friends, share reviews, and discover what others are watching."
    },
    {
      icon: Zap,
      title: "Instant Streaming",
      description: "Quick access to trailers, clips, and streaming platforms for seamless viewing."
    },
    {
      icon: Heart,
      title: "Watchlist & Favorites",
      description: "Save movies to watch later and build your personal collection of favorites."
    },
    {
      icon: Share,
      title: "Easy Sharing",
      description: "Share your favorite movies and reviews across all social platforms."
    },
    {
      icon: Trophy,
      title: "Trending Content",
      description: "Stay updated with the latest trending movies and top-rated content."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-cinema-blue to-cinema-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> CineConnect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the future of movie discovery with our cutting-edge platform designed for true film enthusiasts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group bg-gradient-card hover:shadow-cinema transition-all duration-300 hover:scale-105 border-border/50"
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 relative">
                  <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-2xl flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                    <feature.icon className="w-8 h-8 text-cinema-blue" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-cinema-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;