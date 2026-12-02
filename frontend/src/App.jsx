import { useEffect, useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";

function App() {
    const [movies, setMovies] = useState([]);

    //загрузка фильмов при первом рендере компонента
    useEffect(() => {
        fetch("/api/movies")
            .then((r) => r.json())
            .then(setMovies)
            .catch(() => setMovies([]));
    }, []);

    return (
        <div className="container-fluid-">
            <div className="container">
                <h1 className="mb-4">Movies</h1>
                <MovieForm movies={movies} setMovies={setMovies} />
                <MovieList movies={movies} />
            </div>
        </div>
    );
}

export default App;
