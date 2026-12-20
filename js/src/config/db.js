const mysql = require("mysql2/promise")
require("dotenv").config()

const con = mysql.createPool({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "senha123",
    database: "chessplay"
})

module.exports = con