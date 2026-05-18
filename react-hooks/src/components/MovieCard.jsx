
function MovieCard({ movie, deleteMovie }) {

  return (

    // Movie card container
    <div
      style={{
        width: "250px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        background: "white",
        display: "flex",
        flexDirection: "column"
      }}
    >

      {/* Movie poster */}
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{
          width: "100%",
          height: "300px",
          objectFit: "cover"
        }}
      />

      {/* Movie information */}
      <div style={{
        padding: "15px",
        display: "flex",
        flexDirection: "column",
        flex: 1
      }}>

        <h2 style={{ margin: "0 0 10px 0" }}>{movie.title}</h2>

        <p style={{
          flex: 1,
          overflow: "auto",
          margin: "0 0 10px 0",
          fontSize: "14px"
        }}>
          {movie.description}
        </p>

        <p style={{ margin: "10px 0" }}>
          <strong>Rating:</strong> ⭐ {movie.rating}
        </p>

        {/* Delete movie button */}
        <button
          onClick={() => deleteMovie(movie.id)}
          style={{
            padding: "10px",
            background: "crimson",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "5px",
            fontWeight: "bold",
            transition: "all 0.3s ease",
            transform: "scale(1)"
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "#dc143c";
            e.target.style.boxShadow = "0 6px 12px rgba(220, 20, 60, 0.4)";
            e.target.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "crimson";
            e.target.style.boxShadow = "none";
            e.target.style.transform = "scale(1)";
          }}
        >
          Delete Movie
        </button>

      </div>

    </div>
  );
}

export default MovieCard;