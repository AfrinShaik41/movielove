import { Film, Github, Twitter, Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-cinema-surface border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Film className="w-6 h-6 text-cinema-gold" />
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                CineConnect
              </span>
            </div>
            <p className="text-muted-foreground">
              Your ultimate destination for movie discovery, recommendations, and social sharing.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" className="hover:text-cinema-gold">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-cinema-gold">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-cinema-gold">
                <Github className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-cinema-gold">
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Movies */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Movies</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Popular</Button></li>
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Top Rated</Button></li>
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Upcoming</Button></li>
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Now Playing</Button></li>
            </ul>
          </div>

          {/* TV Shows */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">TV Shows</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Popular</Button></li>
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Top Rated</Button></li>
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">On Air</Button></li>
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Airing Today</Button></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Support</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Help Center</Button></li>
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Contact Us</Button></li>
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Privacy Policy</Button></li>
              <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-cinema-gold">Terms of Service</Button></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 CineConnect. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm mt-2 md:mt-0">
              Made with ❤️ for movie lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;