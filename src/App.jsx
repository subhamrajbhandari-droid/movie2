
import { useState } from "react";
import "./App.css";

const App = () => {
  const [Search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [Error, setError] = useState("");
  const [result, setResults] = useState(null);

  async function searchMovie(e) {
    e.preventDefault();

    const apiKey = "2482914e";
   const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(Search)}`;
    try {
      setLoading(true);
      setError("");

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("Movie Not Found");
      }

      const data = await res.json();
      setResults(data);
    }
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="container">
        <h2>Movie Search App</h2>

        <form onSubmit={searchMovie}>
          <input
            type="search"
            value={Search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {Error && <span>{Error}</span>}
        {loading && <span>Loading...</span>}

        <div className="movie-List">
          {result && (result.Error ? (
            <span>{result.Error}</span>
          ) : (
            result.Search.map((val) => (
              <div className="movie" key={val.imdbID}>
                <img src={val.Poster} alt={val.Title} />
                <h2>{val.Title}</h2>
              </div>)
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default App;
