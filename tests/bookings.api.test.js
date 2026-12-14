jest.mock("../src/repositories/bookings.repository");
jest.mock("../src/repositories/rooms.repository");

const app = require("../src/app");
const bookingsRepository = require("../src/repositories/bookings.repository");
const roomsRepository = require("../src/repositories/rooms.repository");

const VALID_BOOKING = {
  roomId: "2",
  title: "Réunion",
  start: "2026-12-15T09:00",
  end: "2026-12-15T10:00",
};

let server;
let url;

beforeAll((done) => {
  server = app.listen(0, "127.0.0.1", () => {
    url = `http://127.0.0.1:${server.address().port}/api/bookings`;
    done();
  });
});

afterAll((done) => {
  server.close(done);
});

beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  roomsRepository.findAll.mockResolvedValue([{ id: 2, name: "F205" }]);
  bookingsRepository.findByRoom.mockResolvedValue([]);
  bookingsRepository.insert.mockImplementation(async (b) => ({ id: 1, ...b }));
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.resetAllMocks();
});

async function post(changes) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...VALID_BOOKING, ...changes }),
  });
  return { status: res.status, body: await res.json() };
}

test("201 : crée la réservation", async () => {
  const { status, body } = await post({ title: "  Réunion  " });

  expect(status).toBe(201);
  expect(body).toEqual({ ...VALID_BOOKING, id: 1, roomId: 2 });
});

test.each([
  ["une salle inconnue", { roomId: "99" }, "Cette salle n'existe pas"],
  ["un identifiant de salle invalide", { roomId: "abc" }, "Cette salle"],
  ["une salle absente", { roomId: undefined }, "Cette salle n'existe pas"],
  ["un titre absent", { title: undefined }, "objet"],
  ["un titre vide", { title: "   " }, "objet"],
  ["un titre qui n'est pas du texte", { title: { a: 1 } }, "objet"],
  ["une date absente", { start: "" }, "date"],
  ["une date illisible", { end: "demain" }, "date"],
  ["un jour qui n'existe pas", { start: "2026-02-31T09:00" }, "date"],
  ["une date dans un tableau", { start: ["2026-12-15T09:00"] }, "date"],
  ["un fuseau horaire", { start: "2026-12-15T09:00+05:00" }, "date"],
  ["une fin avant le début", { end: "2026-12-15T08:30" }, "après le début"],
  ["une fin égale au début", { end: "2026-12-15T09:00" }, "après le début"],
  ["un créneau hors horaires", { end: "2026-12-15T18:30" }, "fermée"],
  ["une durée de plus de 4 heures", { end: "2026-12-15T14:00" }, "4 heures"],
])("400 : refuse %s", async (_label, changes, message) => {
  const { status, body } = await post(changes);

  expect(body.error).toContain(message);
  expect(status).toBe(400);
  expect(bookingsRepository.insert).not.toHaveBeenCalled();
});

test("409 : refuse un créneau déjà réservé", async () => {
  bookingsRepository.findByRoom.mockResolvedValue([
    {
      title: "B3 DEV",
      start_at: "2026-12-15 09:30:00",
      end_at: "2026-12-15 11:00:00",
    },
  ]);

  const { status, body } = await post();

  expect(status).toBe(409);
  expect(body.error).toBe("Créneau déjà réservé : B3 DEV");
  expect(bookingsRepository.insert).not.toHaveBeenCalled();
});

test("500 : ne divulgue pas le détail de l'erreur", async () => {
  bookingsRepository.findByRoom.mockRejectedValue(new Error("secret interne"));

  const { status, body } = await post();

  expect(status).toBe(500);
  expect(body).toEqual({ error: "Erreur interne du serveur" });
});
