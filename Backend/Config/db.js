import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const db = mysql.createPool({
    host: process.env.MYSQLHOST || process.env.DB_HOST || "localhost",
    user: process.env.MYSQLUSER || process.env.DB_USER || "root",
    password: process.env.MYSQLPASSWORD || process.env.DB_PASSWORD || "",
    database: process.env.MYSQLDATABASE || process.env.DB_NAME || "paketexpress",
    port: process.env.MYSQLPORT || 3306,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test koneksi (safe untuk production)
(async () => {
    try {
        const conn = await db.getConnection();
        console.log("✅ Database connected successfully");
        conn.release();
    } catch (err) {
        console.error("❌ Database connection failed:");
        console.error(err.message);
    }
})();

export default db;