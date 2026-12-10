// Қолжетімділікті тексеру және брондау жасау. console.log қолданылмайды.

// "HH:mm" -> минут саны (салыстыруға ыңғайлы)
function toMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// true — қабаттаспайды, false — қабаттасады.
// Тек бір аудитория мен бір күн тексеріледі.
// Шеттері сәйкес келсе (11:30 және 11:30) — қабаттасу емес.
export function isRoomAvailable(bookings, candidate) {
  const start = toMinutes(candidate.startTime);
  const end = toMinutes(candidate.endTime);

  return !bookings.some((b) => {
    if (b.roomId !== candidate.roomId || b.date !== candidate.date) return false;
    return start < toMinutes(b.endTime) && toMinutes(b.startTime) < end;
  });
}

// { success, bookings, error } қайтарады. Бастапқы массив ешқашан өзгермейді.
export function createBooking(rooms, bookings, candidate) {
  const fail = (error) => ({ success: false, bookings, error });

  if (!rooms.some((room) => room.id === candidate.roomId)) {
    return fail("Аудитория табылмады");
  }
  if (toMinutes(candidate.startTime) >= toMinutes(candidate.endTime)) {
    return fail("Уақыт аралығы дұрыс емес: басталу уақыты аяқталудан ерте болуы керек");
  }
  if (bookings.some((b) => b.id === candidate.id)) {
    return fail("Брондау id мәні қайталанады");
  }
  if (!isRoomAvailable(bookings, candidate)) {
    return fail("Уақыт аралықтары қабаттасады");
  }

  return { success: true, bookings: [...bookings, candidate], error: null };
}
