const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { users } = require("../data/mockDb");

const register = async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 8);

  users.push({
    username: req.body.username,
    password: hashed
  });

  res.json({ msg: "Usuario registrado" });
};

const login = async (req, res) => {
  const user = users.find(u => u.username === req.body.username);

  if (!user) return res.status(400).send("Usuario no encontrado");

  const valid = await bcrypt.compare(req.body.password, user.password);

  if (!valid) return res.status(403).send("Password incorrecta");

  const token = jwt.sign({ username: user.username }, "secret");

  res.json({ token });
};

module.exports = {
  register,
  login
};