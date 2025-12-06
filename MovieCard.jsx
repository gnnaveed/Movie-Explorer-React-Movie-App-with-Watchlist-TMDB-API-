function MovieCard({
  movieObj,
  poster_path,
  name,
  handleAddtoWatchList,       
  handleRemoveFromWatchList,  
  watchList
}) {

  // Check if movie is already in watchlist
  const doesContain = (movie) => watchList.some(m => m.id === movie.id);

  return (
    <div className="relative h-[40vh] w-[200px] rounded-xl overflow-hidden hover:scale-110 duration-300 cursor-pointer">

      {/* Poster */}
      <div
        className="h-full w-full bg-cover bg-center"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original/${poster_path})` }}
      ></div>

      {/* Clickable Emoji */}
      {doesContain(movieObj) ? (
        <div
          className="absolute top-2 right-2 text-xl cursor-pointer bg-black/50 rounded-lg"
          onClick={() => handleRemoveFromWatchList(movieObj)}
        >
          ❌
        </div>
      ) : (
        <div
          className="absolute top-2 right-2 text-4xl cursor-pointer bg-black/50 rounded-lg"
          onClick={() => handleAddtoWatchList(movieObj)}
        >
          😍
        </div>
      )}

      {/* Movie name */}
      <div className="absolute bottom-0 w-full p-2 text-center bg-black/60 text-white text-xl">
        {name}
      </div>
    </div>
  );
}

export default MovieCard;
