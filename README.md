# room-booking

Университет аудиторияларын іздеуге, сүзгілеуге және уақыт қабаттаспайтындай брондауға арналған консольдік жүйе (Node.js, ES modules).

## Іске қосу
```
node main.js
```
Node.js 18+ қажет. Нәтижесінде 8 сценарий күтілетін және нақты нәтижемен консольге шығады.

## Функциялар
- `searchRooms(rooms, query)` — нөмірі/атауы бойынша іздеу (регистрсіз)
- `filterByCapacity(rooms, minCapacity)` — сыйымдылық бойынша сүзгі
- `isRoomAvailable(bookings, candidate)` — қабаттасуды тексеру
- `createBooking(rooms, bookings, candidate)` — `{ success, bookings, error }`

Құрылым мен шешімдер: [architecture.md](architecture.md)
