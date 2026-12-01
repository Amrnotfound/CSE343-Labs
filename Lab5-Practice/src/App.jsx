import { useState } from "react";
import "./style.css";

// ---------- TASK 1: MOVIES WATCH LIST ----------

// Shows 5 stars. Clicking star number n gives the movie n stars.
function Stars({ rating, onRate }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} className="star" onClick={() => onRate(n)}>
          {n <= rating ? "⭐" : "☆"}
        </button>
      ))}
    </div>
  );
}

// One movie in the list.
function Movie({ movie, onRemove, onRate, onReview }) {
  return (
    <li className="box">
      <h3>{movie.title}</h3>
      <Stars rating={movie.rating} onRate={(n) => onRate(movie.id, n)} />
      <p>You gave: {movie.rating === 0 ? "no stars yet" : "⭐".repeat(movie.rating)}</p>
      <textarea
        placeholder="Write your review..."
        value={movie.review}
        onChange={(e) => onReview(movie.id, e.target.value)}
      />
      <button onClick={() => onRemove(movie.id)}>Remove</button>
    </li>
  );
}

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");

  function addMovie() {
    if (title === "") return;
    setMovies([...movies, { id: Date.now(), title: title, rating: 0, review: "" }]);
    setTitle("");
  }

  function removeMovie(id) {
    setMovies(movies.filter((m) => m.id !== id));
  }

  function rateMovie(id, rating) {
    setMovies(movies.map((m) => (m.id === id ? { ...m, rating: rating } : m)));
  }

  function reviewMovie(id, review) {
    setMovies(movies.map((m) => (m.id === id ? { ...m, review: review } : m)));
  }

  return (
    <section>
      <h1>🎬 Movies Watch List</h1>
      <input
        placeholder="Movie title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addMovie}>Add</button>

      <ul>
        {movies.map((m) => (
          <Movie
            key={m.id}
            movie={m}
            onRemove={removeMovie}
            onRate={rateMovie}
            onReview={reviewMovie}
          />
        ))}
      </ul>
    </section>
  );
}

// ---------- TASK 2: COMMENTS ----------

function Comments() {
  const [comments, setComments] = useState([
    { id: 1, name: "Sara", text: "Great explanation of components!", likes: 5 },
    { id: 2, name: "Omar", text: "Props finally make sense to me.", likes: 2 },
  ]);
  const [text, setText] = useState("");

  function postComment() {
    if (text === "") return;
    setComments([...comments, { id: Date.now(), name: "You", text: text, likes: 0 }]);
    setText("");
  }

  function likeComment(id) {
    setComments(comments.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c)));
  }

  return (
    <section>
      <h2>Comments ({comments.length})</h2>
      <input
        placeholder="Write a comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={postComment}>Post</button>

      <ul>
        {comments.map((c) => (
          <li key={c.id} className="comment">
            <span className="avatar">{c.name[0]}</span>
            <div className="box">
              <b>{c.name}</b>
              <p>{c.text}</p>
              <button onClick={() => likeComment(c.id)}>♥ {c.likes}</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------- THE PAGE ----------

function App() {
  return (
    <div className="page">
      <MovieList />
      <Comments />
    </div>
  );
}

export default App;
