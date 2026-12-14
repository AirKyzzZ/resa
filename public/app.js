async function loadRooms() {
  const res = await fetch("/api/rooms");
  const rooms = await res.json();
  document
    .getElementById("room")
    .replaceChildren(
      ...rooms.map((r) => new Option(`${r.name} (${r.capacity} places)`, r.id)),
    );
}

function formatDate(value) {
  return new Date(value.replace(" ", "T")).toLocaleString("fr-FR");
}

function createBookingElement(booking) {
  const room = document.createElement("b");
  room.textContent = booking.room;

  const summary = document.createElement("div");
  summary.append(room, ` — ${booking.title}`);

  const when = document.createElement("div");
  when.className = "when";
  when.textContent = `${formatDate(booking.start_at)} → ${formatDate(booking.end_at)}`;

  const element = document.createElement("li");
  element.className = "booking";
  element.append(summary, when);
  return element;
}

function render(bookings) {
  document
    .getElementById("bookings")
    .replaceChildren(...bookings.map(createBookingElement));
}

async function loadBookings() {
  const res = await fetch("/api/bookings");
  render(await res.json());
}

async function search() {
  const q = document.getElementById("q").value;
  const res = await fetch(`/api/bookings/search?q=${encodeURIComponent(q)}`);
  render(await res.json());
}

async function book(event) {
  event.preventDefault();
  const body = {
    roomId: document.getElementById("room").value,
    title: document.getElementById("title").value,
    start: document.getElementById("start").value,
    end: document.getElementById("end").value,
  };
  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  document.getElementById("message").textContent = res.ok
    ? "Réservation enregistrée"
    : data.error;
  await loadBookings();
}

function showServerError() {
  document.getElementById("message").textContent =
    "Le serveur ne répond pas. Recharge la page pour réessayer.";
}

document.getElementById("booking-form").addEventListener("submit", (event) => {
  book(event).catch(showServerError);
});
document.getElementById("q").addEventListener("input", () => {
  search().catch(showServerError);
});

loadRooms().catch(showServerError);
loadBookings().catch(showServerError);
