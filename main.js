import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import { createBooking } from "./services/bookingService.js";

const names = (list) => list.map((r) => r.name).join(", ") || "(бос)";
let passed = 0;
let total = 0;

function check(title, expected, actual) {
  total++;
  const ok = expected === actual;
  if (ok) passed++;
  console.log(`${ok ? "✔" : "✘"} ${title}`);
  console.log(`   Күтілетін: ${expected}`);
  console.log(`   Нақты:     ${actual}`);
}

const describe = (res) => (res.success ? "Сәтті: жаңа брондау жасалды" : `Бас тарту: ${res.error}`);
const make = (id, roomId, startTime, endTime) => ({
  id, roomId, studentName: "Test", date: "2026-12-10", startTime, endTime
});

console.log("=== Сценарийлер ===\n");

check("«301» бойынша іздеу", "301", names(searchRooms(rooms, "301")));
check("Сыйымдылығы ≥ 30", "301, 502", names(filterByCapacity(rooms, 30)));

const cases = [
  ["№301, 09:30–10:30 (қабаттасады)", make(2, 1, "09:30", "10:30"), "Бас тарту: Уақыт аралықтары қабаттасады"],
  ["№301, 11:30–12:00 (шеті сәйкес)", make(3, 1, "11:30", "12:00"), "Сәтті: жаңа брондау жасалды"],
  ["№405, 10:00–11:30 (басқа аудитория)", make(4, 2, "10:00", "11:30"), "Сәтті: жаңа брондау жасалды"],
  ["№301, 11:00–10:00 (қате аралық)", make(5, 1, "11:00", "10:00"),
    "Бас тарту: Уақыт аралығы дұрыс емес: басталу уақыты аяқталудан ерте болуы керек"],
  ["№999 аудиториясы (roomId: 999)", make(6, 999, "10:00", "11:00"), "Бас тарту: Аудитория табылмады"]
];

for (const [title, candidate, expected] of cases) {
  const res = createBooking(rooms, bookings, candidate);
  check(title, expected, describe(res));
}

const before = bookings.length;
createBooking(rooms, bookings, make(7, 1, "10:00", "11:00"));
check("Бастапқы массив өзгермейді", String(before), String(bookings.length));

console.log(`\nНәтиже: ${passed}/${total} тест өтті`);
