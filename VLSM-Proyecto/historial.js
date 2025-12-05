const { sql, poolPromise } = require("./db");

async function guardar(req, res) {
    const { usuarioId, ipBase, prefijo, subredes, resultado } = req.body;

    try {
        const pool = await poolPromise;

        await pool.request()
            .input("usuarioId", sql.Int, usuarioId)
            .input("ipBase", sql.VarChar, ipBase)
            .input("prefijo", sql.Int, prefijo)
            .input("subredes", sql.Int, subredes)
            .input("resultado", sql.NVarChar, resultado)
            .query(`
                INSERT INTO HistorialVLSM (usuarioId, ipBase, prefijo, subredes, resultado)
                VALUES (@usuarioId, @ipBase, @prefijo, @subredes, @resultado)
            `);

        res.json({ mensaje: "Historial guardado" });

    } catch (err) {
        console.error("❌ Error al guardar historial:", err);
        res.status(500).json({ error: "Error interno" });
    }
}

async function listar(req, res) {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query("SELECT * FROM HistorialVLSM");

        res.json(result.recordset);
    } catch (err) {
        console.error("❌ Error al obtener historial:", err);
        res.status(500).json({ error: "Error interno" });
    }
}

module.exports = { guardar, listar };
