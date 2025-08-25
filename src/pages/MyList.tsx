import { useMyList } from "../context/MyListContext";

const MyList = () => {
  const { myList, removeFromList } = useMyList();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">📌 My List</h1>

      {myList.length === 0 ? (
        <p className="text-gray-500">Your list is empty. Add some movies!</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {myList.map((movie) => (
            <div
              key={movie.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-80 object-cover rounded-t-2xl"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-black">
                  {movie.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {movie.year} • {movie.genre}
                </p>
                <p className="text-yellow-600 font-bold">⭐ {movie.rating}</p>
                <p className="text-sm mt-2 text-gray-700 line-clamp-3">
                  {movie.description}
                </p>

                {/* ✅ Remove button */}
                <button
                  onClick={() => removeFromList(movie.id)}
                  className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  ❌ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyList;
