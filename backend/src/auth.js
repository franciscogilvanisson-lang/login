const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./database");

async function registerUser(req, res) {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (email, password) VALUES (?, ?)";
  db.run(sql, [email, hashedPassword], function (err) {
    if (err) return res.status(500).json({ error: "Erro ao registrar" });

    return res.json({ message: "Usuário registrado com sucesso" });
  });
}

async function loginUser(req, res) {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";
  db.get(sql, [email], async (err, user) => {
    if (err) return res.status(500).json({ error: "Erro interno" });
    if (!user) return res.status(400).json({ error: "Usuário não encontrado" });

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) return res.status(400).json({ error: "Senha incorreta" });

    const token = jwt.sign({ id: user.id }, "meusegredo", { expiresIn: "1h" });

    return res.json({ token });
  });
}

module.exports = { registerUser, loginUser };
