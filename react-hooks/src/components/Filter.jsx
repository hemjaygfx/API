
function Filter({
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter
}) {

  return (

    // Filter container
    <div
      style={{
        display: "flex",
        gap: "10px",
        justifyContent: "center",
        marginTop: "20px"
      }}
    >

      {/* Search by title */}
      <input
        type="text"
        placeholder="Search by title"
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
        style={{
          padding: "10px",
          width: "250px"
        }}
      />

      {/* Filter by rating */}
      <input
        type="number"
        placeholder="Minimum rating"
        value={ratingFilter}
        onChange={(e) => setRatingFilter(Number(e.target.value))}
        style={{
          padding: "10px",
          width: "180px"
        }}
      />

    </div>
  );
}

export default Filter;