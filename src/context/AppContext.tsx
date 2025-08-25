import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Movie } from '@/data/movies';

interface User {
  username: string;
  isLoggedIn: boolean;
}

interface AppContextType {
  // User state
  user: User;
  login: (username: string) => void;
  logout: () => void;
  
  // Watchlist
  watchlist: string[];
  addToWatchlist: (movieId: string) => void;
  removeFromWatchlist: (movieId: string) => void;
  isInWatchlist: (movieId: string) => boolean;
  
  // Filters and search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedGenre: string;
  setSelectedGenre: (genre: string) => void;
  selectedRating: string;
  setSelectedRating: (rating: string) => void;
  selectedYear: string;
  setSelectedYear: (year: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [user, setUser] = useLocalStorage<User>('cineconnect_user', {
    username: '',
    isLoggedIn: false,
  });
  
  const [watchlist, setWatchlist] = useLocalStorage<string[]>('cineconnect_watchlist', []);
  const [searchQuery, setSearchQuery] = useLocalStorage<string>('cineconnect_search', '');
  const [selectedGenre, setSelectedGenre] = useLocalStorage<string>('cineconnect_genre', 'All');
  const [selectedRating, setSelectedRating] = useLocalStorage<string>('cineconnect_rating', 'All');
  const [selectedYear, setSelectedYear] = useLocalStorage<string>('cineconnect_year', 'All');

  const login = (username: string) => {
    setUser({ username, isLoggedIn: true });
  };

  const logout = () => {
    setUser({ username: '', isLoggedIn: false });
  };

  const addToWatchlist = (movieId: string) => {
    setWatchlist(prev => [...prev, movieId]);
  };

  const removeFromWatchlist = (movieId: string) => {
    setWatchlist(prev => prev.filter(id => id !== movieId));
  };

  const isInWatchlist = (movieId: string) => {
    return watchlist.includes(movieId);
  };

  const value: AppContextType = {
    user,
    login,
    logout,
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    selectedRating,
    setSelectedRating,
    selectedYear,
    setSelectedYear,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};