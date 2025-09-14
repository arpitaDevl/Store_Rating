const mysql = require('mysql2/promise');

let db = null;

async function connectDb() {
    if (!db) {
        db = await mysql.createConnection({
            host: "localhost",
            user: "root",
            password: "AParpita",
            database: "store_rating"
        });
        console.log("✅ Database connected successfully");
    }
    return db;
}

function getDb() {
    if (!db) {
        throw new Error("DB not connected. Call connectDb() first.");
    }
    return db;
}

module.exports = {
    connectDb,
    getDb,
};
