const Ticket = require("../models/ticket.model");

async function getTickets(req, res, next) {
  try {
    const tickets = await Ticket.find();

    res.status(200).json({
      ok: true,
      data: tickets
    });
  } catch (error) {
    next(error);
  }
}

async function getTicketById(req, res, next) {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        ok: false,
        error: "Ticket no encontrado"
      });
    }

    res.status(200).json({
      ok: true,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
}

async function createTicket(req, res, next) {
  try {
    const ticket = await Ticket.create(req.body);

    res.status(201).json({
      ok: true,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
}

async function updateTicket(req, res, next) {
  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!ticket) {
      return res.status(404).json({
        ok: false,
        error: "Ticket no encontrado"
      });
    }

    res.status(200).json({
      ok: true,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
}

async function deleteTicket(req, res, next) {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        ok: false,
        error: "Ticket no encontrado"
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket
};