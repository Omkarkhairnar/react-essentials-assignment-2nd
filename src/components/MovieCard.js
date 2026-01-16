function MovieCard({ movie, toggleFavorite, isFavorite }) {
  return (
    <div className="movie">
      <h4>{movie.title}</h4>
      <p>Year: {movie.year}</p>
      <p>⭐ {movie.rating}</p>
      <button onClick={() => toggleFavorite(movie)}>
        {isFavorite ? "Unfavorite" : "Favorite"}
      </button>
    </div>
  );
}

export default MovieCard;
