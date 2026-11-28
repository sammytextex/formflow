
import pool from "./src/config/database.js";

async function testDatabaseConnection() {
    try {
        const result = await pool.query("SELECT NOW()");

        console.log("Database connection successful!");
        console.log("PostgreSQL server time:", result.rows[0].now);

    } catch (error) {
        console.error("Database connection failed!");
        console.error("Full error:", error);
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);
        console.error("Error code:", error.code);
        console.error("Error stack:", error.stack);

    } finally {
        await pool.end();
    }
}

testDatabaseConnection();
