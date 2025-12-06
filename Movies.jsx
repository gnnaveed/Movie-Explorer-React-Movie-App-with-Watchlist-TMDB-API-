import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import axios from "axios";
import Pageination from "./Pageination";

function Movies({ handleAddtoWatchList, handleRemoveFromWatchList, watchList }) {
  const [movies, setMovies] = useState([]);
  const [pageNo, setPageNo] = useState(1);

  const handlePrev = () => {
    if (pageNo === 1) return;
    setPageNo(pageNo - 1);
  };

  const handleNext = () => {
    setPageNo(pageNo + 1);
  };

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=1f9574a3d04d57c9eea6f5009c506947&language=en-US&page=${pageNo}`
      )
      .then((res) => {
        setMovies(res.data.results);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [pageNo]);

  return (
    <div className="p-5">
      <div className="text-center text-2xl font-bold m-5">
        Trending Movies
      </div>

      <div className="grid grid-cols-5 gap-5 place-items-center">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movieObj={movie}
            poster_path={movie.poster_path}
            name={movie.original_title}
            watchList={watchList}
            handleAddtoWatchList={handleAddtoWatchList}
            handleRemoveFromWatchList={handleRemoveFromWatchList}
          />
        ))}
      </div>

      <Pageination
        pageNo={pageNo}
        handleNext={handleNext}
        handlePrev={handlePrev}
      />
    </div>
  );
}

export default Movies;


