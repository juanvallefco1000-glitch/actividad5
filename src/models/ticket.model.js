const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 3
    },
    description: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["pendiente", "en_proceso", "resuelto"],
      default: "pendiente"
    },
    priority: {
      type: String,
      enum: ["baja", "media", "alta"],
      default: "media"
    },
    requesterName: {
      type: String,
      required: true
    },
    requesterEmail: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: "general"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Ticket", ticketSchema);