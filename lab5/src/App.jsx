
import { useState } from "react";
import "./App.css";

function App() {
  const [movieName, setMovieName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(1);
  const [movies, setMovies] = useState([]);

  function addMovie() {
    if (movieName.trim() === "") {
      return;
    }

    const newMovie = {
      id: Date.now() + Math.random(),
      name: movieName.trim(),
      review: review.trim(),
      rating: rating,
    };

    setMovies([...movies, newMovie]);

    setMovieName("");
    setReview("");
    setRating(1);
  }

  function removeMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  return (
    <div className="app">
      <h1>🎬 My Film Journal</h1>
      <p className="subtitle">
        Save the films you watch and share your thoughts.
      </p>

      <div className="movie-form">
        <h2>Log a Film</h2>

        <input
          type="text"
          placeholder="What did you watch?"
          value={movieName}
          onChange={(event) => setMovieName(event.target.value)}
        />

        <textarea
          placeholder="What did you think of the film?"
          value={review}
          onChange={(event) => setReview(event.target.value)}
        />

        <label htmlFor="rating">Your Star Rating</label>

        <select
          id="rating"
          value={rating}
          onChange={(event) =>
            setRating(Number(event.target.value))
          }
        >
          <option value={1}>⭐ 1 Star</option>
          <option value={2}>⭐⭐ 2 Stars</option>
          <option value={3}>⭐⭐⭐ 3 Stars</option>
          <option value={4}>⭐⭐⭐⭐ 4 Stars</option>
          <option value={5}>⭐⭐⭐⭐⭐ 5 Stars</option>
        </select>

        <button onClick={addMovie}>
          + Save Film
        </button>
      </div>

      <h2>Films I Have Watched ({movies.length})</h2>

      {movies.length === 0 ? (
        <p>Your film journal is empty. Log your first film above!</p>
      ) : (
        <div className="movie-list">
          {movies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <h3>{movie.name}</h3>

              <p className="stars">
                {"⭐".repeat(movie.rating)}
              </p>

              <p className="review">
                {movie.review || "No thoughts recorded yet."}
              </p>

              <button
                className="remove-btn"
                onClick={() => removeMovie(movie.id)}
              >
                ❌ Delete Entry
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
