import moviesData from "./data/movies";
import { useState } from "react";

// Import components
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import MovieForm from "./components/MovieForm";

function App() {

  // State for movies list
  const [movies, setMovies] = useState(moviesData);

  // State for title filter
  const [titleFilter, setTitleFilter] = useState("");

  // State for rating filter
  const [ratingFilter, setRatingFilter] = useState(0);

  // Function to add new movie
  const addMovie = (newMovie) => {

    setMovies([...movies, newMovie]);
  };

  // Function to delete movie
  const deleteMovie = (id) => {

    const updatedMovies = movies.filter(
      (movie) => movie.id !== id
    );

    setMovies(updatedMovies);
  };

  // Filter movies by title and rating
  const filteredMovies = movies.filter((movie) => {

    return (
      movie.title
        .toLowerCase()
        .includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
    );
  });

  return (

    <div
      style={{
        padding: "20px",
        background: "#f5f5f5",
        minHeight: "100vh"
      }}
    >

      {/* Application title */}
      <h1 style={{ textAlign: "center" }}>
        Movie App 🎬
      </h1>

      {/* Filter component */}
         <Filter
        titleFilter={titleFilter}
        setTitleFilter={setTitleFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
      />

      {/* Add movie form */}
      <MovieForm addMovie={addMovie} />

      {/* Movies list */}
      <MovieList
        movies={filteredMovies}
        deleteMovie={deleteMovie}
      />

    </div>
  );
}

export default App;