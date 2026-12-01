import { useState } from "react";

// Shows 5 stars. Clicking star number n gives the movie n stars.
function Stars({ rating, onRate }) {
    return (
        <div className="stars">
            {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} className="star" onClick={() => onRate(n)}>
                    {n <= rating ? "⭐" : "☆"}
                </button>
            ))}
        </div>
    );
}

// One movie in the list.
function MovieCard({ movie, onRemove, onRate, onReview }) {
    return (
        <li className="movie">
            <div className="movie-top">
                <h3>{movie.title}</h3>
                <button className="remove" onClick={() => onRemove(movie.id)}>Remove</button>
            </div>

            <Stars rating={movie.rating} onRate={(n) => onRate(movie.id, n)} />
            <p className="given">You gave: {"⭐".repeat(movie.rating)}</p>

            <textarea
                placeholder="Write your review..."
                value={movie.review}
                onChange={(e) => onReview(movie.id, e.target.value)}
            />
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
        <section className="card">
            <h1>🎬 Movies Watch List</h1>

            <div className="add-row">
                <input
                    placeholder="Movie title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button onClick={addMovie}>Add</button>
            </div>

            <ul className="movies">
                {movies.map((m) => (
                    <MovieCard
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

export default MovieList;
