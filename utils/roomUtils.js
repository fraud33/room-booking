// Аудиторияларды іздеу және сүзгілеу. Бастапқы массив өзгертілмейді.

// Нөмірі немесе атауы бойынша, регистрді ескермей іздейді.
export function searchRooms(rooms, query) {
  const q = String(query).trim().toLowerCase();
  if (q === "") return [];
  return rooms.filter((room) => room.name.toLowerCase().includes(q));
}

// Сыйымдылығы minCapacity-ден кем емес аудиториялар.
export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter((room) => room.capacity >= minCapacity);
}
