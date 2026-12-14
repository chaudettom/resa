jest.mock("../src/repositories/bookings.repository");
jest.mock("../src/repositories/rooms.repository");

const bookings = require("../src/repositories/bookings.repository");
const rooms = require("../src/repositories/rooms.repository");
const app = require("../src/app");

let server;
let base;

beforeAll((done) => {
  server = app.listen(0, () => {
    base = `http://localhost:${server.address().port}`;
    done();
  });
});

afterAll((done) => {
  server.close(done);
});

beforeEach(() => {
  rooms.findById.mockResolvedValue({ id: 2, name: "F205" });
  bookings.findByRoom.mockResolvedValue([]);
  bookings.insert.mockImplementation(async (b) => ({ id: 1, ...b }));
});

const post = (body) =>
  fetch(`${base}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

const valid = {
  roomId: 2,
  title: "Cours",
  start: "2026-12-01T09:00",
  end: "2026-12-01T11:00",
};

test("201 : création", async () => {
  expect((await post(valid)).status).toBe(201);
});

test("400 : fin avant début", async () => {
  const res = await post({
    ...valid,
    start: "2026-12-01T11:00",
    end: "2026-12-01T09:00",
  });
  expect(res.status).toBe(400);
  expect((await res.json()).error).toMatch(/après le début/);
});

test("400 : titre vide", async () => {
  expect((await post({ ...valid, title: "  " })).status).toBe(400);
});

test("400 : date invalide", async () => {
  expect((await post({ ...valid, start: "pas une date" })).status).toBe(400);
});

test("400 : salle inexistante", async () => {
  rooms.findById.mockResolvedValue(null);
  expect((await post(valid)).status).toBe(400);
});

test("409 : conflit de créneau", async () => {
  bookings.findByRoom.mockResolvedValue([
    {
      title: "B3 DEV",
      start_at: "2026-12-01 10:00:00",
      end_at: "2026-12-01 12:00:00",
    },
  ]);
  expect((await post(valid)).status).toBe(409);
});
