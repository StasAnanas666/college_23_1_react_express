const MovieList = ({ movies }) => {
    return (
        <ul className="list-group my-4">
            {movies.map((movie) => (
                <li className="list-group-item list-group-item-dark">
                    <span className="fw-bold">Название: </span>
                    {movie.title}
                    <br />
                    <span className="fw-bold">Режиссер: </span>
                    {movie.director}
                    <br />
                    <span className="fw-bold">Жанр: </span>
                    {movie.genre}
                    <br />
                    <span className="fw-bold">Год выпуска: </span>
                    {movie.year}
                </li>
            ))}
        </ul>
    );
};

export default MovieList;
