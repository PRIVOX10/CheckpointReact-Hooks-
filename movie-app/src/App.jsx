import { Fragment } from "react";
import MovieList from "./MovieList";

function App() {
  return (
    <Fragment>
      <div className="App">
        <h1 className="text-3xl font-bold text-center my-6">My Movie App</h1>
        <MovieList />
      </div>
    </Fragment>
  );
}

export default App;
