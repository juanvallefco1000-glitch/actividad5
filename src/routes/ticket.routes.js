const express = require("express");

const {
  getTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket
} = require("../controllers/ticket.controller");

const {
  validateCreateTicket,
  validateUpdateTicket
} = require("../middlewares/validateTicket");

const router = express.Router();

router.get("/", getTickets);
router.get("/:id", getTicketById);
router.post("/", validateCreateTicket, createTicket);
router.put("/:id", validateUpdateTicket, updateTicket);
router.delete("/:id", deleteTicket);

module.exports = router;