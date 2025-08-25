import React, { createContext, useContext, useState } from "react";

interface Movie {
  id: number;
  title: string;
  poster: string;
  year: string;
  genre: string;
  rating: number;
  description: string;
}

interface MyListContextType {
  myList: Movie[];
  addToList: (movie: Movie) => void;
  removeFromList: (id: number) => void;
}

const MyListContext = createContext<MyListContextType | undefined>(undefined);

export const MyListProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [myList, setMyList] = useState<Movie[]>([]);

  const addToList = (movie: Movie) => {
    setMyList((prev) => {
      if (prev.find((m) => m.id === movie.id)) return prev; // avoid duplicates
      return [...prev, movie];
    });
  };

  const removeFromList = (id: number) => {
    setMyList((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <MyListContext.Provider value={{ myList, addToList, removeFromList }}>
      {children}
    </MyListContext.Provider>
  );
};

export const useMyList = () => {
  const context = useContext(MyListContext);
  if (!context) throw new Error("useMyList must be used inside MyListProvider");
  return context;
};
