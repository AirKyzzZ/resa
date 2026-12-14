const path = require("node:path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const roomsRoutes = require("./routes/rooms.routes");
const bookingsRoutes = require("./routes/bookings.routes");

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } },
  }),
);
app.use(cors({ origin: process.env.APP_ORIGIN || "http://localhost:3000" }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/rooms", roomsRoutes);
app.use("/api/bookings", bookingsRoutes);

app.use((err, req, res, _next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    error: status < 500 ? err.message : "Erreur interne du serveur",
  });
});

module.exports = app;
