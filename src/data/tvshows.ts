import big from "../assets/bigboss.jpg";
import coti from "../assets/cotiswarudu.jpg";
import kapil from "../assets/kapil.jpg";
import sarkar from "../assets/sarkar.jpg";

export const tvShowsData = [
  {
    id: 1,
    title: "Big Boss",
    genre: "Drama",
    year: 2020,
    rating: 8.7,
    poster: big,
    description: "A reality show where contestants live together under one roof with challenges."
  },
  {
    id: 2,
    title: "Cotiswarudu",
    genre: "Action",
    year: 2021,
    rating: 8.2,
    poster: coti,
    description: "A thrilling action-packed show with dramatic storytelling."
  },
  {
    id: 3,
    title: "Kapil Sharma Show",
    genre: "Comedy",
    year: 2019,
    rating: 8.9,
    poster: kapil,
    description: "A comedy talk show full of laughter and celebrity interviews."
  },
  {
    id: 4,
    title: "Sarkar",
    genre: "Drama",
    year: 2022,
    rating: 9.1,
    poster: sarkar,
    description: "A political drama showcasing strategy, power, and leadership."
  },
];

export const genres = ["All", "Drama", "Sci-Fi", "Fantasy", "Comedy", "Action"];
export const ratings = ["All", "9.0+", "8.5+", "8.0+"];
export const years = ["All", "2025", "2024", "2023", "2022", "2021", "2020", "2019"];
