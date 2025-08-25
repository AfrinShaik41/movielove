import kgfPoster from "../assets/kgf.jpeg";
import rrrPoster from "../assets/rrr.jpg";
import salarPoster from "../assets/salar.jpg";
import sitaPoster from "../assets/sita.jpg";
import demonPoster from "../assets/demonty.jpg";
import sirPoster from "../assets/sir.jpg";
import vasanthPoster from "../assets/vasanth.jpg";
import dnaPoster from "../assets/dna.jpg";



export interface Movie {
  id: string;
  title: string;
  year: string;
  rating: number;
  poster: string;
  genre: string;
  description?: string;
}

export const moviesData: Movie[] = [
  {
    id: "1",
    title: "KGF",
    year: "2018",
    rating: 8.5,
    poster: kgfPoster,
    genre: "Action",
    description: "The story of Rocky bhai and his journey in the gold mines."
  },
  {
    id: "2",
    title: "RRR",
    year: "2022",
    rating: 9.0,
    poster: rrrPoster,
    genre: "Drama",
    description: "A fictional story about two Indian revolutionaries."
  },
  {
    id: "3",
    title: "Salar",
    year: "2023",
    rating: 8.8,
    poster: salarPoster,
    genre: "Action",
    description: "An action-packed thriller from Prashanth Neel."
  },
  {
    id: "4",
    title: "Sita Ramam",
    year: "2022",
    rating: 9.1,
    poster: sitaPoster,
    genre: "Romance",
    description: "A timeless romantic drama that touched many hearts."
  },
  {
    id: "5",
    title: "Demon Tycoon",
    year: "2021",
    rating: 7.9,
    poster: demonPoster,
    genre: "Fantasy",
    description: "A dark fantasy thriller full of suspense."
  },
  {
  id: "6",
  title: "Hero",
  year: "2020",
  rating: 7.5,
  poster: dnaPoster,
  genre: "Action",
  description: "A powerful story of a man who becomes a hero by destiny."
},
{
  id: "7",
  title: "Sir",
  year: "2023",
  rating: 8.2,
  poster: sirPoster,
  genre: "Drama",
  description: "An emotional story of a dedicated teacher who inspires students."
},
{
  id: "8",
  title: "Vasanth",
  year: "2024",
  rating: 7.9,
  poster: vasanthPoster,
  genre: "Romance",
  description: "A heartfelt love story capturing the beauty of youth."
}

  
];

export const genres = ["All", "Action", "Sci-Fi", "Crime", "Drama"];
export const ratings = ["All", "9.0+", "8.5+", "8.0+"];
export const years = ["All", "2010s", "2000s", "1990s", "1970s"];