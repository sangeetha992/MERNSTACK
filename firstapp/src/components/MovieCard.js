function MovieCard({ movie }) {
  if (!movie) return null;

  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} />
      <p>{movie.title}</p>
      <p>{movie.year}</p>
    </div>
  );
}

export { MovieCard };