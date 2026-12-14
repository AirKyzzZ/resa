const {
  checkRules,
  BookingRuleError,
} = require("../src/services/bookings.service");

const DAY = "2026-11-26";

function booking(start, end, endDay = DAY) {
  return { start: `${DAY}T${start}`, end: `${endDay}T${end}` };
}

function existing(start, end) {
  return {
    title: "B3 DEV",
    start_at: `${DAY} ${start}:00`,
    end_at: `${DAY} ${end}:00`,
  };
}

describe("horaires d'ouverture (8h–18h)", () => {
  test.each([
    ["commence à l'ouverture", "08:00", "10:00"],
    ["finit à la fermeture", "16:00", "18:00"],
  ])("accepte une réservation qui %s", (_label, start, end) => {
    expect(() => checkRules(booking(start, end), [])).not.toThrow();
  });

  test.each([
    ["commence avant 8h", "07:59", "09:00"],
    ["finit après 18h", "17:00", "18:01"],
    ["a lieu entièrement le soir", "19:00", "20:00"],
  ])("refuse une réservation qui %s", (_label, start, end) => {
    expect(() => checkRules(booking(start, end), [])).toThrow(BookingRuleError);
  });

  test("refuse une réservation qui passe minuit", () => {
    expect(() =>
      checkRules(booking("23:00", "02:00", "2026-11-27"), []),
    ).toThrow("La salle est fermée");
  });
});

describe("durée (4 heures au maximum)", () => {
  test("accepte 4 heures pile", () => {
    expect(() => checkRules(booking("09:00", "13:00"), [])).not.toThrow();
  });

  test("refuse 4 heures et 1 minute", () => {
    expect(() => checkRules(booking("09:00", "13:01"), [])).toThrow(
      "4 heures au maximum",
    );
  });
});

describe("chevauchements avec un cours de 11h à 13h", () => {
  const course = existing("11:00", "13:00");

  test.each([
    ["l'englobe (ticket #14)", "10:30", "13:30"],
    ["a les mêmes horaires", "11:00", "13:00"],
    ["est à l'intérieur", "11:30", "12:30"],
    ["déborde sur le début", "10:00", "11:30"],
    ["déborde sur la fin", "12:30", "14:00"],
    ["commence en même temps et finit après", "11:00", "14:00"],
    ["commence avant et finit en même temps", "10:00", "13:00"],
  ])("refuse une réservation qui %s", (_label, start, end) => {
    expect(() => checkRules(booking(start, end), [course])).toThrow(
      "Créneau déjà réservé : B3 DEV",
    );
  });

  test.each([
    ["finit quand le cours commence", "09:00", "11:00"],
    ["commence quand le cours finit", "13:00", "15:00"],
  ])("accepte une réservation qui %s", (_label, start, end) => {
    expect(() => checkRules(booking(start, end), [course])).not.toThrow();
  });
});
