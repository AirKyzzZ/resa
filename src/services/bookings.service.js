const _ = require("lodash");
const repository = require("../repositories/bookings.repository");
const roomsRepository = require("../repositories/rooms.repository");

const OPENING_HOUR = 8;
const CLOSING_HOUR = 18;
const MAX_DURATION_MS = 4 * 60 * 60 * 1000;
const DATE_FORMAT = /^[1-9]\d{3}-\d{2}-(\d{2})[T ]\d{2}:\d{2}(:\d{2})?$/;

class BookingRuleError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

function toDate(value) {
  return new Date(String(value).replace(" ", "T"));
}

function isValidDate(value) {
  const match = typeof value === "string" && DATE_FORMAT.exec(value);
  return Boolean(match) && toDate(value).getDate() === Number(match[1]);
}

function minutesOfDay(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function overlaps(a, b) {
  return a.start < b.end && a.end > b.start;
}

function isWithinOpeningHours(date) {
  const minutes = minutesOfDay(date);
  return minutes >= OPENING_HOUR * 60 && minutes <= CLOSING_HOUR * 60;
}

function checkInput({ title, start, end }) {
  if (typeof title !== "string" || title.trim() === "") {
    throw new BookingRuleError("L'objet de la réservation est obligatoire");
  }
  if (!isValidDate(start) || !isValidDate(end)) {
    throw new BookingRuleError(
      "Les dates de début et de fin doivent être valides",
    );
  }
  if (toDate(end) <= toDate(start)) {
    throw new BookingRuleError("La fin doit être après le début");
  }
}

async function findRoom(roomId) {
  const rooms = await roomsRepository.findAll();
  const room = rooms.find(({ id }) => String(id) === String(roomId));
  if (!room) {
    throw new BookingRuleError("Cette salle n'existe pas");
  }
  return room;
}

function checkRules(booking, existing) {
  const start = toDate(booking.start);
  const end = toDate(booking.end);
  if (!isWithinOpeningHours(start) || !isWithinOpeningHours(end)) {
    throw new BookingRuleError(
      "La salle est fermée sur ce créneau (ouverture 8h–18h)",
    );
  }
  if (end - start > MAX_DURATION_MS) {
    throw new BookingRuleError("Une réservation dure 4 heures au maximum");
  }
  const clash = existing.find((other) =>
    overlaps(
      { start, end },
      { start: toDate(other.start_at), end: toDate(other.end_at) },
    ),
  );
  if (clash) {
    throw new BookingRuleError(`Créneau déjà réservé : ${clash.title}`, 409);
  }
}

async function listBookings() {
  return _.sortBy(await repository.findAll(), "start_at");
}

async function searchBookings(q) {
  return repository.search(q);
}

async function createBooking(input) {
  checkInput(input);
  const room = await findRoom(input.roomId);
  const booking = {
    roomId: room.id,
    title: input.title.trim(),
    start: input.start,
    end: input.end,
  };
  checkRules(booking, await repository.findByRoom(room.id));
  return repository.insert(booking);
}

module.exports = {
  listBookings,
  searchBookings,
  createBooking,
  checkRules,
  BookingRuleError,
};
