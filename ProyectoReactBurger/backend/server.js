import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Conexión MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "ricar2004",
  database: "burger_king"
});

// 🔹 Verificar conexión
db.connect(err => {
  if (err) {
    console.error("Error de conexión:", err);
    return;
  }
  console.log("MySQL conectado");
});

// 🔹 Obtener todas las hamburguesas
app.get("/burgers", (req, res) => {
  db.query("SELECT * FROM burgers", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// 🔹 Crear hamburguesa
app.post("/create", (req, res) => {
  const { name, email, message } = req.body;

  const sql = "INSERT INTO burgers (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    res.json({
      id: result.insertId,
      name,
      email,
      message
    });
  });
});

// 🔹 Eliminar hamburguesa
app.delete("/delete/:id", (req, res) => {
  const { id } = req.params;

  console.log("ID recibido para eliminar:", id);

  const sql = "DELETE FROM burgers WHERE id = ?";
  db.query(sql, [id], (err, ) => {
    if (err) {
      console.error("Error eliminando:", err);
      return res.status(500).json({ error: err });
    }

    res.json({ success: true });
  });
});

// 🔹 Editar hamburguesa
app.put("/edit/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, message } = req.body;

  const sql = "UPDATE burgers SET name = ?, email = ?, message = ? WHERE id = ?";
  db.query(sql, [name, email, message, id], (err, ) => {
    if (err) return res.status(500).json({ error: err });

    res.json({ success: true });
  });
});

// 🔹 Iniciar servidor
app.listen(3001, () => {
  console.log("Servidor corriendo en http://localhost:3001");
});
