import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// Pool lebih stabil daripada single connection
const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "paketexpress",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test koneksi saat server jalan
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