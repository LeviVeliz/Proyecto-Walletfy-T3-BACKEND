import { Event } from "../schemas/events.js";

export const getAllEvents = async () => Event.find();
export const getEventById = async (id) => Event.findById(id);
export const saveEvent = async (data) => new Event(data).save();
export const updateEvent = async (id, data) =>
  Event.findByIdAndUpdate(id, data, { new: true });
export const deleteEvent = async (id) => Event.findByIdAndDelete(id);
