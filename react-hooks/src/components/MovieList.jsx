import MovieCard from "./MovieCard";

function MovieList({ movies, deleteMovie }) {

  return (

    // Movies grid container
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
        marginTop: "20px"
      }}
    >

      {/* Loop through movies */}
      {movies.map((movie) => (

        <MovieCard
          key={movie.id}
          movie={movie}
          deleteMovie={deleteMovie}
        />

      ))}

    </div>
  );
}

export default MovieList;