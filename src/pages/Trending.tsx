import React from "react";

const trendingMovies = [
  { title: "Coolie", image: new URL("../assets/coolie.jpg", import.meta.url).href },
  { title: "War", image: new URL("../assets/war.jpg", import.meta.url).href },
  { title: "Maha", image: new URL("../assets/maha.jpg", import.meta.url).href },
  { title: "Mirai", image: new URL("../assets/mirai.jpg", import.meta.url).href },
];

const Trending = () => {
  return (
    <div className="px-6 py-12 bg-background text-foreground">
      <h2 className="text-3xl font-bold mb-6 flex items-center">
        <span className="mr-2">🔥</span> Trending
      </h2>
      <p className="text-muted-foreground mb-8">
        Check out what’s popular right now!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {trendingMovies.map((movie, index) => (
          <div
            key={index}
            className="bg-card rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-transform duration-300"
          >
            <img
              src={movie.image}
              alt={movie.title}
              className="w-full h-80 md:h-96 object-cover object-center"
            />
            <div className="p-4 text-center font-semibold text-lg">{movie.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trending;
