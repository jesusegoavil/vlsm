const { connect } = require("./db");

async function test() {
    const pool = await connect();

    if (!pool) {
        console.log("❌ No hay conexión a SQL Server");
        return;
    }

    console.log("✅ Todo OK. Conexión funcionando.");

    const result = await pool.request().query("SELECT GETDATE() AS fecha");
    console.log(result.recordset);
}

test();
