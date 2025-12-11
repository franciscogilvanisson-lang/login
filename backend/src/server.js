const express = require("express");
const cors = require("cors");
const { registerUser, loginUser } = require("./auth");
const authMiddleware = require("./middleware/authMiddleware");
const db = require("./database"); // ADICIONE ISSO

const app = express();
app.use(cors());
app.use(express.json());

// Registro
app.post("/register", registerUser);

// Login
app.post("/login", loginUser);

// Rota protegida /me
app.get("/me", authMiddleware, (req, res) => {
    const sql = "SELECT id, email FROM users WHERE id = ?";

    db.get(sql, [req.user.id], (err, user) => {
        if (err) {
            return res.status(500).json({ error: "Erro ao buscar usuário" });
        }

        return res.json(user);
    });
});

// Iniciar servidor
app.listen(3001, () => {
    console.log("Backend rodando");
});
