import { useState } from "react";
import MovieCard from "./MovieCard";

function MovieExplorer() {
  const movies = [
    { id: 1, title: "Interstellar", year: 2014, rating: 8.6 },
    { id: 2, title: "Star Wars: A New Hope", year: 1977, rating: 8.6 },
    { id: 3, title: "The Star", year: 2017, rating: 6.1 },
  ];

  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFavorite = (movie) => {
    setFavorites((prev) =>
      prev.some((fav) => fav.id === movie.id)
        ? prev.filter((fav) => fav.id !== movie.id)
        : [...prev, movie]
    );
  };

  return (
    <div className="movie-explorer">
      <h2>Movie Explorer</h2>

      <input
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search === "" && <p>Start typing to search movies</p>}
      {search !== "" && filteredMovies.length === 0 && (
        <p>No movies found</p>
      )}

      <div className="movie-list">
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            toggleFavorite={toggleFavorite}
            isFavorite={favorites.some((fav) => fav.id === movie.id)}
          />
        ))}
      </div>

      <div className="favorites">
        <h3>Favorite Movies</h3>
        {favorites.length === 0 && (
          <p>You haven’t added any favourites yet</p>
        )}
        {favorites.map((movie) => (
          <p key={movie.id}>{movie.title}</p>
        ))}
      </div>
    </div>
  );
}

export default MovieExplorer;
