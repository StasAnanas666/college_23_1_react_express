//* документация mysql2
//https://sidorares.github.io/node-mysql2/docs

const mysql = require("mysql2/promise");

//пул подключений к СУБД
const pool = mysql.createPool({
    host: process.env.DB_HOST || "mysql",
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || "appuser",
    password: process.env.DB_PASSWORD || "apppassword",
    database: process.env.DB_NAME || "moviesdb",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

//повторные подключения к СУБД
async function waitForDb(retries = 15, delayMs = 2000) {
    for (let i = 1; i <= retries; i++) {
        try {
            //получем подключение из пула
            const conn = await pool.getConnection();
            //пингуем MySQL(проверяем соединение)
            await conn.ping();
            //освобождаем поток после успешного пинга, чтобы он вернулся в пул
            conn.release();
            console.log("MySQL ready");
            //завершаем работу функции
            return;
        } catch (error) {
            console.error(
                `MySQL not ready (${i}/${retries}): ${error.code || error.message}`,
            );
            //повтор пинга после задержки
            await new Promise((r) => setTimeout(r, delayMs));
        }
    }
    throw new Error("MySQL is unreachable");
}

module.exports = { pool, waitForDb };