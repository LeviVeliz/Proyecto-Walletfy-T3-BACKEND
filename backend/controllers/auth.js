import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

router.post("/register", async (req, res) => {
  try {
    const { username, password, role } = req.body;
    await User.createUser(username, password, role);
    res.json({ code: "OK", message: "Usuario registrado" });
  } catch (err) {
    res.status(500).json({ code: "ER", message: "Error al registrar usuario" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Basic ")) {
      return res.status(401).json({ code: "NO_AUTH", message: "Credenciales requeridas" });
    }

    const base64 = authHeader.split(" ")[1];
    const [username, password] = Buffer.from(base64, "base64").toString().split(":");

    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ code: "INV", message: "Usuario no encontrado" });

    const valid = await user.validatePassword(password);
    if (!valid) return res.status(401).json({ code: "INV", message: "Contraseña incorrecta" });

    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("session", token, { httpOnly: true });
    res.json({ code: "OK", token });
  } catch {
    res.status(500).json({ code: "ER", message: "Error en login" });
  }
});

export default router;
