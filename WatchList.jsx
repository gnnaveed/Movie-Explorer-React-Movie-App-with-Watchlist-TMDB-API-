import React, { useEffect, useState } from "react";
import { genreids } from "../Utility/Genere";

function WatchList({ watchList = [], handleRemoveFromWatchList, setWatchList }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [genreList, setGenreList] = useState(["All Genres"]);
  const [currGenre, setCurrGenre] = useState("All Genres");

  // Filter Movies
  const filteredMovies = watchList.filter((movie) => {
    const movieName = (movie.title || movie.name || "").toLowerCase();
    const matchesSearch = movieName.includes(searchTerm.toLowerCase());

    const matchesGenre =
      currGenre === "All Genres" ||
      (movie.genre_ids || []).some((id) => genreids[id] === currGenre);

    return matchesSearch && matchesGenre;
  });

  // Genre Filter Click
  const handleFilter = (genre) => {
    setCurrGenre(genre);
  };

  // Sort functions
  const sortIncreasing = () => {
    setWatchList([...watchList].sort((a, b) => a.vote_average - b.vote_average));
  };

  const sortDecreasing = () => {
    setWatchList([...watchList].sort((a, b) => b.vote_average - a.vote_average));
  };

  const sortPopularityIncreasing = () => {
    setWatchList([...watchList].sort((a, b) => a.popularity - b.popularity));
  };

  const sortPopularityDecreasing = () => {
    setWatchList([...watchList].sort((a, b) => b.popularity - a.popularity));
  };

  // Build Genre List Dynamically
useEffect(() => {
  const genres = watchList
    .flatMap(movie => movie.genre_ids || [])
    .map(id => genreids[id])
    .filter(Boolean);

  const firstFour = [...new Set(genres)].slice(0, 4); 
  setGenreList(["All Genres", ...firstFour]); 
}, [watchList]);



  return (
    <>
      {/* Genre Buttons */}
      <div className="flex justify-center flex-wrap m-4 gap-4">
        {genreList.map((genre) => (
          <div
            key={genre}
            onClick={() => handleFilter(genre)}
            className={`flex justify-center items-center h-[2rem] w-[20vh] text-center rounded-lg text-white font-bold cursor-pointer ${
              currGenre === genre ? "bg-blue-500" : "bg-gray-500"
            }`}
          >
            {genre}
          </div>
        ))}
      </div>

      {/* Search Input */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search Movies📽️🍿"
          className="h-[3rem] w-[20rem] bg-black/20 outline-none px-4 text-white rounded"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Watchlist Table */}
      {filteredMovies.length === 0 ? (
        <p className="text-center mt-4 text-gray-600">
          Your watchlist is empty or no movie matches your search.
        </p>
      ) : (
        <div className="overflow-hidden rounded-lg border border-gray-300 m-8">
          <table className="w-full text-gray-600 text-center">
            <thead className="border-b-2 bg-gray-100">
              <tr>
                <th>Name</th>
                <th>
                  <div className="flex justify-center items-center gap-2">
                    <i
                      onClick={sortIncreasing}
                      className="fa-solid fa-arrow-up cursor-pointer"
                    ></i>
                    Ratings
                    <i
                      onClick={sortDecreasing}
                      className="fa-solid fa-arrow-down cursor-pointer"
                    ></i>
                  </div>
                </th>

                <th>
                  <div className="flex justify-center items-center gap-2">
                    <i
                      onClick={sortPopularityIncreasing}
                      className="fa-solid fa-arrow-up cursor-pointer"
                    ></i>
                    Popularity
                    <i
                      onClick={sortPopularityDecreasing}
                      className="fa-solid fa-arrow-down cursor-pointer"
                    ></i>
                  </div>
                </th>

                <th>Genre</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredMovies.map((movie) => (
                <tr key={movie.id} className="border-b-2 hover:bg-gray-50">
                  <td className="flex items-center gap-4 px-6 py-4">
                    <img
                      className="h-[15vh] rounded"
                      src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`}
                      alt={movie.title || movie.name}
                    />
                    <div>{movie.title || movie.name}</div>
                  </td>

                  <td>{movie.vote_average}</td>
                  <td>{movie.popularity}</td>

                  <td>
                    {(movie.genre_ids || [])
                      .map((id) => genreids[id])
                      .filter(Boolean)
                      .join(", ") || "Unknown"}
                  </td>

                  <td
                    className="text-red-800 cursor-pointer font-bold"
                    onClick={() => handleRemoveFromWatchList(movie)}
                  >
                    Delete
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default WatchList;
