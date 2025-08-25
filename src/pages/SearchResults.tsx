import { useLocation } from "react-router-dom";

const SearchResults = () => {
  const query = new URLSearchParams(useLocation().search).get("query");

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">Search Results for: {query}</h2>
      {/* Later you can fetch results using API here */}
      <p className="text-gray-400">No results yet. (Add API integration)</p>
    </div>
  );
};

export default SearchResults;
