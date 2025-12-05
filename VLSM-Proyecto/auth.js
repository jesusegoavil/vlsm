// auth.js
const { connect } = require("./db");
const sql = require("mssql");
const bcrypt = require("bcryptjs");

// Helper: toma valor de usuario desde body (usuario o username)
function getUserFromBody(body) {
  return body.usuario || body.username || "";
}

// ----------------- Registro handler -----------------
async function handleRegister(req, res) {
  const usuario = getUserFromBody(req.body);
  const password = req.body.password;

  if (!usuario || !password) {
    return res.status(400).json({ ok: false, msg: "Completa usuario y contraseña" });
  }

  try {
    const pool = await connect();
    if (!pool) return res.status(500).json({ ok: false, msg: "No hay conexión a la BD" });

    // Verificar existencia
    const check = await pool.request()
      .input("username", sql.VarChar, usuario)
      .query("SELECT id FROM Usuarios WHERE username = @username");

    if (check.recordset.length > 0) {
      return res.status(400).json({ ok: false, msg: "El usuario ya existe" });
    }

    // Hashear contraseña
    const hash = await bcrypt.hash(password, 10);

    // Insertar
    await pool.request()
      .input("username", sql.VarChar, usuario)
      .input("password", sql.VarChar, hash)
      .query("INSERT INTO Usuarios (username, password) VALUES (@username, @password)");

    return res.json({ ok: true, msg: "Usuario registrado correctamente" });

  } catch (err) {
    console.error("Error en registro:", err);
    return res.status(500).json({ ok: false, msg: "Error interno en el servidor" });
  }
}

// ----------------- Login handler -----------------
async function handleLogin(req, res) {
  const usuario = getUserFromBody(req.body);
  const password = req.body.password;

  if (!usuario || !password) {
    return res.status(400).json({ ok: false, msg: "Completa usuario y contraseña" });
  }

  try {
    const pool = await connect();
    if (!pool) return res.status(500).json({ ok: false, msg: "No hay conexión a la BD" });

    const result = await pool.request()
      .input("username", sql.VarChar, usuario)
      .query("SELECT * FROM Usuarios WHERE username = @username");

    if (result.recordset.length === 0) {
      return res.status(401).json({ ok: false, msg: "Usuario no encontrado" });
    }

    const user = result.recordset[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ ok: false, msg: "Contraseña incorrecta" });
    }

    // Si necesitas sesión: req.session.userId = user.id;  (si tienes express-session)
    return res.json({ ok: true, msg: "Inicio de sesión exitoso", usuario: { id: user.id, username: user.username } });

  } catch (err) {
    console.error("Error en login:", err);
    return res.status(500).json({ ok: false, msg: "Error interno en el servidor" });
  }
}

module.exports = { handleRegister, handleLogin };
