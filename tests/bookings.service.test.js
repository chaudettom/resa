jest.mock("../src/repositories/bookings.repository");
jest.mock("../src/repositories/rooms.repository");

const repository = require("../src/repositories/bookings.repository");
const roomsRepository = require("../src/repositories/rooms.repository");
const {
  checkRules,
  createBooking,
} = require("../src/services/bookings.service");

const existing = [
  {
    title: "B3 DEV",
    start_at: "2026-11-26 11:00:00",
    end_at: "2026-11-26 13:00:00",
  },
];

const booking = (start, end) => ({
  start: `2026-11-26T${start}`,
  end: `2026-11-26T${end}`,
});

describe("horaires d'ouverture 8h-18h", () => {
  test("accepte un créneau dans les horaires", () => {
    expect(() => checkRules(booking("08:00", "10:00"), [])).not.toThrow();
    expect(() => checkRules(booking("16:00", "18:00"), [])).not.toThrow();
  });

  test("refuse un début avant 8h", () => {
    expect(() => checkRules(booking("07:30", "09:00"), [])).toThrow(/fermée/);
  });

  test("refuse une fin après 18h", () => {
    expect(() => checkRules(booking("16:30", "18:30"), [])).toThrow(/fermée/);
  });
});

describe("durée maximale de 4h", () => {
  test("accepte exactement 4h", () => {
    expect(() => checkRules(booking("09:00", "13:00"), [])).not.toThrow();
  });

  test("refuse plus de 4h", () => {
    expect(() => checkRules(booking("09:00", "13:30"), [])).toThrow(/4 heures/);
  });
});

describe("chevauchements", () => {
  test("refuse un créneau qui déborde sur le début d'une réservation", () => {
    expect(() => checkRules(booking("10:00", "12:00"), existing)).toThrow(
      /déjà réservé/,
    );
  });

  test("refuse un créneau qui déborde sur la fin d'une réservation", () => {
    expect(() => checkRules(booking("12:00", "14:00"), existing)).toThrow(
      /déjà réservé/,
    );
  });

  test("refuse un créneau identique", () => {
    expect(() => checkRules(booking("11:00", "13:00"), existing)).toThrow(
      /déjà réservé/,
    );
  });

  test("refuse un créneau contenu dans une réservation", () => {
    expect(() => checkRules(booking("11:30", "12:30"), existing)).toThrow(
      /déjà réservé/,
    );
  });

  test("refuse un créneau qui en englobe un autre (bug F205 10h30-13h30)", () => {
    expect(() => checkRules(booking("10:30", "13:30"), existing)).toThrow(
      /déjà réservé/,
    );
  });

  test("accepte un créneau qui finit quand l'autre commence", () => {
    expect(() => checkRules(booking("09:00", "11:00"), existing)).not.toThrow();
  });

  test("accepte un créneau qui commence quand l'autre finit", () => {
    expect(() => checkRules(booking("13:00", "15:00"), existing)).not.toThrow();
  });
});

describe("createBooking", () => {
  beforeEach(() => {
    roomsRepository.findById.mockResolvedValue({ id: 2, name: "F205" });
  });

  test("n'insère pas une réservation en conflit", async () => {
    repository.findByRoom.mockResolvedValue(existing);
    await expect(
      createBooking({ roomId: 2, title: "x", ...booking("10:30", "13:30") }),
    ).rejects.toThrow(/déjà réservé/);
    expect(repository.insert).not.toHaveBeenCalled();
  });
});
