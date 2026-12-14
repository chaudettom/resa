function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  node.append(...children);
  return node;
}

async function loadRooms() {
  const res = await fetch("/api/rooms");
  const rooms = await res.json();
  document.getElementById("room").replaceChildren(
    ...rooms.map((r) =>
      el("option", {
        value: r.id,
        textContent: `${r.name} (${r.capacity} places)`,
      }),
    ),
  );
}

function formatDate(value) {
  return new Date(value.replace(" ", "T")).toLocaleString("fr-FR");
}

function render(bookings) {
  document.getElementById("bookings").replaceChildren(
    ...bookings.map((b) =>
      el("div", { className: "booking" }, [
        el("div", {}, [el("b", { textContent: b.room }), ` — ${b.title}`]),
        el("div", {
          className: "when",
          textContent: `${formatDate(b.start_at)} → ${formatDate(b.end_at)}`,
        }),
      ]),
    ),
  );
}

async function loadBookings() {
  const res = await fetch("/api/bookings");
  render(await res.json());
}

async function search() {
  const q = document.getElementById("q").value;
  const res = await fetch("/api/bookings/search?q=" + encodeURIComponent(q));
  render(await res.json());
}

async function book() {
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
  loadBookings();
}

document.getElementById("booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  book();
});
document.getElementById("q").addEventListener("keyup", search);

loadRooms();
loadBookings();
