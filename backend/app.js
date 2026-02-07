const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./config/db");
const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors()); // Habilita CORS para todas las solicitudes
app.use(express.json()); // Parsea cuerpos JSON en peticiones

app.use(express.static(path.join(__dirname, "public")));

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("¡Servidor funcionando correctamente!");
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// Probar conexión a la base de datos
db.getConnection()
  .then((conn) => {
    console.log("Conexión a MySQL exitosa!");
    conn.release();
  })
  .catch((err) => {
    console.error("Error de conexión a MySQL:", err);
  });

// Ruta para obtener todos los géneros
app.get("/generos", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM generos ORDER BY nombre");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ruta para obtener todas las plataformas
app.get("/plataformas", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT *, estatus.nombre as estatus, plataformas.nombre as nombre FROM `plataformas` INNER JOIN estatus on plataformas.id_estatus = estatus.idestatus");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ruta para obtener Usuarios
app.get("/usuarios", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ruta para obtener los Juegos
app.get("/juegos", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT *, generos.nombre AS genero, juegos.nombre AS nombre, estatus.nombre AS estatus FROM `juegos` INNER JOIN generos ON juegos.idgenero = generos.idgenero INNER JOIN estatus on juegos.idestatus = estatus.idestatus");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
