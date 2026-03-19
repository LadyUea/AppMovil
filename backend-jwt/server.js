const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const SECRET_KEY = "clave_secreta";

const user = {
  username: "admin",
  password: "123456"
};

app.post("/login", (req, res) => {

  const { username, password } = req.body;

  if (username === user.username && password === user.password) {

    const token = jwt.sign(
      { username: username },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login exitoso",
      token: token
    });

  } else {
    res.status(401).json({
      message: "Credenciales incorrectas"
    });
  }

});

function verificarToken(req, res, next) {

  const bearerHeader = req.headers["authorization"];

  if (!bearerHeader) {
    return res.status(403).json({ message: "Token requerido" });
  }

  const token = bearerHeader.split(" ")[1];

  jwt.verify(token, SECRET_KEY, (err, decoded) => {

    if (err) {
      return res.status(403).json({ message: "Token inválido" });
    }

    req.user = decoded;
    next();

  });

}

app.get("/perfil", verificarToken, (req, res) => {

  res.json({
    message: "Acceso permitido",
    usuario: req.user
  });

});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});