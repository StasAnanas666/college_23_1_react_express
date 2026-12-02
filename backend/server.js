const express = require("express");
const cors = require("cors");
const { pool, waitForDb } = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

//middleware-компоненты
app.use(cors());
app.use(express.json());

//конечные точки

app.get("/", () => console.log("Server main page"));

//получение списка фильмов
app.get("/api/movies", async (req, res) => {
    try {
        const [movies] = await pool.query("select * from movies");
        return res.json(movies);
    } catch (error) {
        console.error(error);
        return res
            .status(error.code || 500)
            .json({ error: "Произошла ошибка при получении списка фильмов" });
    }
});

//получение фильма по Id
app.get("/api/movies/:id", async (req, res) => {
    try {
        //получаем id из параметров адресной строки
        const { id } = req.params;
        //ищем фильм по id в бд
        const [movies] = await pool.query("select * from movies where id = ?", [
            id,
        ]);
        //если фильм не найден
        if (!movies.length) {
            return res.status(404).json({ error: "Фильм не найден" });
        }
        return res.json(movies[0]);
    } catch (error) {
        console.error(error);
        return res
            .status(error.code || 500)
            .json({ error: "Произошла ошибка при получении фильма по Id" });
    }
});

//добавление фильма
app.post("/api/movies", async (req, res) => {
    try {
        //получем данные фильма из тела запроса
        const { title, director, genre, year } = req.body || {};
        if (!title || !director || !genre || !year) {
            return res
                .status(400)
                .json(
                    "Название, режиссер, жанр или год выхода фильма не переданы",
                );
        }
        //запрос на добавление в бд
        const [result] = await pool.query(
            "insert into movies(title, director, genre, year) values(?,?,?,?)",
            [title, director, genre, year],
        );
        //находим фильм по id добавленной записи
        const [movies] = await pool.query("select * from movies where id = ?", [
            result.insertId,
        ]);
        return res.status(201).json(movies[0]);
    } catch (error) {
        console.error(error);
        return res
            .status(error.code || 500)
            .json({ error: "Произошла ошибка при добавлении фильма" });
    }
});

//запуск сервера после проверки подключения к mysql
(async () => {
    try {
        await waitForDb();
        app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
    } catch (error) {
        console.error("Невоможно запустить сервер: ", error);
        process.exit(1);
    }
})();
