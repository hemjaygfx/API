import { useState } from "react";
function MovieForm({ addMovie }) {

  // Local states for form inputs
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Create new movie object
    const newMovie = {
      id: Date.now(),
      title,
      description,
      posterURL,
      rating: Number(rating)
    };

    // Send new movie to App component
    addMovie(newMovie);

    // Clear input fields
    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating("");
  };

  return (

    // Movie form container
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        width: "350px",
        margin: "30px auto"
      }}
    >

      <input
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{ padding: "10px" }}
      />

      <input
        type="text"
        placeholder="Movie description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        style={{ padding: "10px" }}
      />

      <input
        type="text"
         placeholder="Poster URL"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
        required
        style={{ padding: "10px" }}
      />

      <input
        type="number"
        placeholder="Movie rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        required
        style={{ padding: "10px" }}
      />

      <button
        type="submit"
        style={{
          padding: "12px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
          borderRadius: "5px",
          fontWeight: "bold",
          fontSize: "16px",
          transition: "all 0.3s ease",
          transform: "scale(1)"
        }}
        onMouseEnter={(e) => {
          e.target.style.background = "#1a1a1a";
          e.target.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.6)";
          e.target.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.target.style.background = "black";
          e.target.style.boxShadow = "none";
          e.target.style.transform = "scale(1)";
        }}
      >
        Add Movie
      </button>

    </form>
  );
}

export default MovieForm;