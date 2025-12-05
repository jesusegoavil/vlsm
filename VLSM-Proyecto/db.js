const sql = require("mssql");

const config = {
    user: "sa",
    password: "santiaguito2020",
    server: "DESKTOP-BGQMNGO",
    port: 1433,
    database: "LoginApp",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

async function connect() {
    try {
        const pool = await sql.connect(config);
        console.log("✅ Conexión exitosa a SQL Server");
        return pool;
    } catch (err) {
        console.error("❌ Error de conexión SQL:", err);
        return null;
    }
}

module.exports = { connect };
