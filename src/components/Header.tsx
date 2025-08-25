import { Search, Film, User, Menu, LogOut, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useApp } from "@/context/AppContext";
import { genres, ratings, years } from "@/data/movies";
import { useState } from "react";

const Header = () => {
  const { 
    user, 
    login, 
    logout, 
    watchlist,
    searchQuery, 
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    selectedRating,
    setSelectedRating,
    selectedYear,
    setSelectedYear 
  } = useApp();
  
  const [loginInput, setLoginInput] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleLogin = () => {
    if (loginInput.trim()) {
      login(loginInput.trim());
      setLoginInput('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-cinema-surface/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Film className="w-8 h-8 text-cinema-gold" />
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              CineConnect
            </h1>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Search movies, shows, actors..." 
                className="pl-10 bg-cinema-overlay border-border focus:ring-cinema-gold"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Button variant="ghost" className="text-foreground hover:text-cinema-gold">
              Movies
            </Button>
            <Button variant="ghost" className="text-foreground hover:text-cinema-gold">
              TV Shows
            </Button>
            <Button variant="ghost" className="text-foreground hover:text-cinema-gold">
              Trending
            </Button>
            <Button 
              variant="ghost" 
              className="text-foreground hover:text-cinema-gold"
              onClick={() => {
                const watchlistSection = document.getElementById('watchlist');
                if (watchlistSection) {
                  watchlistSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              My List {user.isLoggedIn && watchlist.length > 0 && (
                <span className="ml-1 bg-cinema-gold text-cinema-blue text-xs px-1 rounded-full">
                  {watchlist.length}
                </span>
              )}
            </Button>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Search className="w-5 h-5" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className="hidden md:flex"
            >
              <Filter className="w-5 h-5" />
            </Button>

            {user.isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground hidden sm:block">
                  Hi, {user.username}
                </span>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={logout}
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Username"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="w-24 sm:w-32 bg-cinema-overlay border-border text-xs"
                />
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={handleLogin}
                >
                  Login
                </Button>
              </div>
            )}
            
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        {/* Filters Row */}
        {showFilters && (
          <div className="border-t border-border mt-4 pt-4">
            <div className="flex flex-wrap gap-4 items-center">
              <span className="text-sm font-medium text-muted-foreground">Filters:</span>
              
              <Select value={selectedGenre} onValueChange={setSelectedGenre}>
                <SelectTrigger className="w-32 bg-cinema-overlay border-border">
                  <SelectValue placeholder="Genre" />
                </SelectTrigger>
                <SelectContent className="bg-cinema-surface border-border">
                  {genres.map((genre) => (
                    <SelectItem key={genre} value={genre} className="text-foreground hover:bg-cinema-overlay">
                      {genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedRating} onValueChange={setSelectedRating}>
                <SelectTrigger className="w-32 bg-cinema-overlay border-border">
                  <SelectValue placeholder="Rating" />
                </SelectTrigger>
                <SelectContent className="bg-cinema-surface border-border">
                  {ratings.map((rating) => (
                    <SelectItem key={rating} value={rating} className="text-foreground hover:bg-cinema-overlay">
                      {rating}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-32 bg-cinema-overlay border-border">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent className="bg-cinema-surface border-border">
                  {years.map((year) => (
                    <SelectItem key={year} value={year} className="text-foreground hover:bg-cinema-overlay">
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  setSelectedGenre('All');
                  setSelectedRating('All');
                  setSelectedYear('All');
                  setSearchQuery('');
                }}
                className="border-border hover:bg-cinema-overlay"
              >
                Clear All
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;