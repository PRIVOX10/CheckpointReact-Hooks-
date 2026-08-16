import { useState } from "react";
import MovieCard from "./MovieCard";
import Filter from "./Filter";

function MovieList() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description:
        "A thief who steals corporate secrets through dream-sharing technology.",
      posterURL: "https://picsum.photos/200?1",
      rating: 9,
    },
    {
      title: "Interstellar",
      description: "A team travels through a wormhole in space.",
      posterURL: "https://picsum.photos/200?2",
      rating: 8,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState("");

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
  });

  const addMovie = () => {
    if (!newMovie.title) return;
    setMovies([...movies, newMovie]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: "" });
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(titleFilter.toLowerCase());
    const matchesRate = rateFilter ? movie.rating >= Number(rateFilter) : true;
    return matchesTitle && matchesRate;
  });

  return (
    <div className="text-center">
      <Filter
        titleFilter={titleFilter}
        setTitleFilter={setTitleFilter}
        rateFilter={rateFilter}
        setRateFilter={setRateFilter}
      />

      <div className="flex gap-4 justify-center mb-6 flex-wrap">
        <input
          type="text"
          placeholder="Title"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
          className="border rounded px-2 py-1"
        />
        <input
          type="text"
          placeholder="Description"
          value={newMovie.description}
          onChange={(e) =>
            setNewMovie({ ...newMovie, description: e.target.value })
          }
          className="border rounded px-2 py-1"
        />
        <input
          type="text"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={(e) =>
            setNewMovie({ ...newMovie, posterURL: e.target.value })
          }
          className="border rounded px-2 py-1"
        />
        <input
          type="number"
          placeholder="Rating"
          value={newMovie.rating}
          onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
          className="border rounded px-2 py-1"
        />
        <button
          onClick={addMovie}
          className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
        >
          Add Movie
        </button>
      </div>

      <div className="flex flex-wrap gap-4 justify-center">
        {filteredMovies.map((movie, index) => (
          <MovieCard key={index} {...movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieList;
