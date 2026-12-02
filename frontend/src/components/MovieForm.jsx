import { useState } from "react";

const MovieForm = ({ movies, setMovies }) => {
    //состояния для полей ввода
    const [title, setTitle] = useState("");
    const [director, setDirector] = useState("");
    const [genre, setGenre] = useState("");
    const [year, setYear] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("/api/movies", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title, director, genre, year }),
        })
            .then((r) => r.json())
            .then((movie) => setMovies([...movies, movie]))
            .catch(() => setMovies(movies));
        //очистка полей ввода
        setTitle("");
        setDirector("");
        setGenre("");
        setYear("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="row g-3">
                <div className="col-md-6 col-12">
                    <div className="form-group">
                        <input
                            type="text"
                            className="form-control"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Введите название фильма..."
                        />
                    </div>
                </div>
                <div className="col-md-6 col-12">
                    <div className="form-group">
                        <input
                            type="text"
                            className="form-control"
                            value={director}
                            onChange={(e) => setDirector(e.target.value)}
                            placeholder="Введите режиссера фильма..."
                        />
                    </div>
                </div>
                <div className="col-md-8 col-12">
                    <div className="form-group">
                        <input
                            type="text"
                            className="form-control"
                            value={genre}
                            onChange={(e) => setGenre(e.target.value)}
                            placeholder="Введите жанр фильма..."
                        />
                    </div>
                </div>
                <div className="col-md-4 col-12">
                    <div className="form-group">
                        <input
                            type="number"
                            min="1900"
                            max="2026"
                            className="form-control"
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            placeholder="Введите год выхода фильма..."
                        />
                    </div>
                </div>
                <div className="col-12">
                    <button type="submit" className="btn btn-outline-success">
                        Сохранить
                    </button>
                </div>
            </div>
        </form>
    );
};

export default MovieForm;
