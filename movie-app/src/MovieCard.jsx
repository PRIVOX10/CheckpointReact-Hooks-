function MovieCard({ title, description, posterURL, rating }) {
  return (
    <div className="border rounded-lg shadow-md p-4 w-64">
      <img
        src={posterURL}
        alt={title}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-lg font-bold mt-2">{title}</h2>
      <p className="text-sm text-gray-600">{description}</p>
      <p className="mt-1 font-semibold">Rating: {rating}</p>
    </div>
  );
}

export default MovieCard;
