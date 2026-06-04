function validateCreateTicket(req, res, next) {
  const {
    title,
    description,
    status,
    priority,
    requesterName,
    requesterEmail,
    category
  } = req.body || {};

  if (!title || typeof title !== "string" || title.length < 3) {
    return res.status(400).json({
      ok: false,
      error: "El campo title es obligatorio, debe ser texto y tener mínimo 3 caracteres"
    });
  }

  if (!description || typeof description !== "string") {
    return res.status(400).json({
      ok: false,
      error: "El campo description es obligatorio y debe ser texto"
    });
  }

  if (!requesterName || typeof requesterName !== "string") {
    return res.status(400).json({
      ok: false,
      error: "El campo requesterName es obligatorio y debe ser texto"
    });
  }

  if (!requesterEmail || typeof requesterEmail !== "string") {
    return res.status(400).json({
      ok: false,
      error: "El campo requesterEmail es obligatorio y debe ser texto"
    });
  }

  if (status !== undefined && !["pendiente", "en_proceso", "resuelto"].includes(status)) {
    return res.status(400).json({
      ok: false,
      error: "El campo status debe ser pendiente, en_proceso o resuelto"
    });
  }

  if (priority !== undefined && !["baja", "media", "alta"].includes(priority)) {
    return res.status(400).json({
      ok: false,
      error: "El campo priority debe ser baja, media o alta"
    });
  }

  if (category !== undefined && typeof category !== "string") {
    return res.status(400).json({
      ok: false,
      error: "El campo category debe ser texto"
    });
  }

  next();
}

function validateUpdateTicket(req, res, next) {
  const {
    title,
    description,
    status,
    priority,
    requesterName,
    requesterEmail,
    category
  } = req.body || {};

  if (title !== undefined && (typeof title !== "string" || title.length < 3)) {
    return res.status(400).json({
      ok: false,
      error: "El campo title debe ser texto y tener mínimo 3 caracteres"
    });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({
      ok: false,
      error: "El campo description debe ser texto"
    });
  }

  if (requesterName !== undefined && typeof requesterName !== "string") {
    return res.status(400).json({
      ok: false,
      error: "El campo requesterName debe ser texto"
    });
  }

  if (requesterEmail !== undefined && typeof requesterEmail !== "string") {
    return res.status(400).json({
      ok: false,
      error: "El campo requesterEmail debe ser texto"
    });
  }

  if (status !== undefined && !["pendiente", "en_proceso", "resuelto"].includes(status)) {
    return res.status(400).json({
      ok: false,
      error: "El campo status debe ser pendiente, en_proceso o resuelto"
    });
  }

  if (priority !== undefined && !["baja", "media", "alta"].includes(priority)) {
    return res.status(400).json({
      ok: false,
      error: "El campo priority debe ser baja, media o alta"
    });
  }

  if (category !== undefined && typeof category !== "string") {
    return res.status(400).json({
      ok: false,
      error: "El campo category debe ser texto"
    });
  }

  next();
}

module.exports = {
  validateCreateTicket,
  validateUpdateTicket
};