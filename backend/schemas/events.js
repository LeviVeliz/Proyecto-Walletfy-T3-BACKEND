import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  descripcion: {
    type: String,
    required: false,
    trim: true
  },
  cantidad: {
    type: Number,
    required: true
  },
  fecha: {
    type: Date,
    required: true
  },
  tipo: {
    type: String,
    enum: ["ingreso", "egreso"],
    required: true
  },
  adjunto: {
    type: String,
    required: false,
    default: null
  }
});

export const Event = mongoose.model("Event", eventSchema);
