import express from "express";
import * as EventModel from "../models/events.js";
import { authRequired } from "../middlewares/auth.js";

const router = express.Router();

router.use(authRequired);

router.get("/", async (req, res) => {
  const events = await EventModel.getAllEvents();
  res.json({ code: "OK", data: events });
});

router.get("/:id", async (req, res) => {
  const event = await EventModel.getEventById(req.params.id);
  if (!event) return res.status(404).json({ code: "NF", message: "No encontrado" });
  res.json({ code: "OK", data: event });
});

router.post("/", async (req, res) => {
  const saved = await EventModel.saveEvent(req.body);
  res.json({ code: "OK", data: saved });
});

router.put("/:id", async (req, res) => {
  const updated = await EventModel.updateEvent(req.params.id, req.body);
  if (!updated) return res.status(404).json({ code: "NF", message: "No encontrado" });
  res.json({ code: "OK", data: updated });
});

router.delete("/:id", async (req, res) => {
  const deleted = await EventModel.deleteEvent(req.params.id);
  if (!deleted) return res.status(404).json({ code: "NF", message: "No encontrado" });
  res.json({ code: "OK", data: deleted });
});

export default router;
