const express = require("express");
const morgan = require("morgan");

const ticketRoutes = require("./routes/ticket.routes");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "API de Tickets funcionando correctamente"
  });
});

app.use("/tickets", ticketRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;