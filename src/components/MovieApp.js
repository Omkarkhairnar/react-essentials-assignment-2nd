import { useState } from "react";

function MovieApp() {
  const moviesData = [
    { id: 1, title: "Inception" },
    { id: 2, title: "Interstellar" },
    { id: 3, title: "Avengers" },
    { id: 4, title: "Titanic" },
    { id: 5, title: "Joker" }
  ];

  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState([]);

  // Filter movies based on search
  const filteredMovies = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  // Toggle favourite
  const toggleFavourite = (movie) => {
    if (favourites.includes(movie)) {
      setFavourites(favourites.filter(fav => fav !== movie));
    } else {
      setFavourites([...favourites, movie]);
    }
  };

  return (
    <div className="movie-container">
      <h2>🎬 Movie Database</h2>

      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>All Movies</h3>
      {filteredMovies.length === 0 ? (
        <p>No movies found</p>
      ) : (
        filteredMovies.map(movie => (
          <div key={movie.id} className="movie-card">
            <span>{movie.title}</span>
            <button onClick={() => toggleFavourite(movie)}>
              {favourites.includes(movie) ? "❌ Remove" : "❤️ Favourite"}
            </button>
          </div>
        ))
      )}

      <hr />

      {/* 🔥 B5.1 FAVOURITE MOVIES SECTION */}
      <h3>❤️ Favourite Movies</h3>

      {favourites.length === 0 ? (
        <p>No favourite movies yet</p>
      ) : (
        favourites.map((movie, index) => (
          <div key={index} className="movie-card">
            {movie.title}
          </div>
        ))
      )}
    </div>
  );
}

export default MovieApp;


