import { useState } from "react";
import "./App.css";

export default function App() {
  /* =======================
     PART A – PORTFOLIO CARD
     ======================= */
  const photos = [
    "https://i.pravatar.cc/150?img=12",
    "https://i.pravatar.cc/150?img=32",
    "https://i.pravatar.cc/150?img=45",
  ];

  const skills = [
    "Design Systems",
    "React",
    "TypeScript",
    "Figma",
    "Accessibility",
  ];

  const [dark, setDark] = useState(false);
  const [likes, setLikes] = useState(128);
  const [photoIndex, setPhotoIndex] = useState(0);

  /* =======================
     PART B – MOVIE EXPLORER
     ======================= */
  const moviesData = [
    { id: 1, title: "Interstellar", year: 2014, rating: 8.6 },
    { id: 2, title: "Star Wars: A New Hope", year: 1977, rating: 8.6 },
    { id: 3, title: "The Star", year: 2017, rating: 6.1 },
  ];

  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  const filteredMovies = moviesData.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFavorite = (movie) => {
    if (favorites.find((fav) => fav.id === movie.id)) {
      setFavorites(favorites.filter((fav) => fav.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      {/* ================= PORTFOLIO CARD ================= */}
      <h2>Portfolio Card</h2>

      <div className="card">
        <img src={photos[photoIndex]} alt="profile" />
        <h3>TuteDude</h3>
        <p>Product Designer & Frontend Engineer</p>
        <p>
          I design and build calm, focused product experiences for fast-moving
          teams.
        </p>

        <div className="skills">
          {skills.map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>

        <div className="buttons">
          <button onClick={() => setDark(!dark)}>Toggle Theme</button>
          <button
            onClick={() =>
              setPhotoIndex((photoIndex + 1) % photos.length)
            }
          >
            Change Photo
          </button>
          <button onClick={() => alert("Thanks for visiting!")}>
            Show Alert
          </button>
        </div>

        <button className="like" onClick={() => setLikes(likes + 1)}>
          ❤️ {likes}
        </button>
      </div>

      {/* ================= MOVIE EXPLORER ================= */}
      <h2>Movie Explorer</h2>

      <input
        type="text"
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
          <div key={movie.id} className="movie">
            <h4>{movie.title}</h4>
            <p>Year: {movie.year}</p>
            <p>Rating: ⭐ {movie.rating}</p>
            <button onClick={() => toggleFavorite(movie)}>
              {favorites.find((fav) => fav.id === movie.id)
                ? "Unfavorite"
                : "Favorite"}
            </button>
          </div>
        ))}
      </div>

      <h3>Favorite Movies</h3>
      {favorites.length === 0 && (
        <p>You haven’t added any favourites yet</p>
      )}

      {favorites.map((movie) => (
        <p key={movie.id}>{movie.title}</p>
      ))}
    </div>
  );
}
