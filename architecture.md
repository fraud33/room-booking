# Архитектура

## Файлдар құрылымы
```
room-booking/
├── data/data.js                 # rooms, bookings массивтері
├── utils/roomUtils.js           # searchRooms, filterByCapacity
├── services/bookingService.js   # isRoomAvailable, createBooking
├── main.js                      # сценарийлерді іске қосу, консольге шығару
├── architecture.md
├── README.md
└── package.json                 # "type": "module"
```

## Модульдердің тәуелділігі
```
main.js ──► data/data.js
   │
   ├──────► utils/roomUtils.js
   │
   └──────► services/bookingService.js
```
Циклдік импорт жоқ: data, utils, services бір-бірін импорттамайды, тек main.js оларды біріктіреді.

## Брондау алгоритмі (createBooking)
```
Кіріс: rooms, bookings, candidate
  │
  ├─ roomId rooms ішінде жоқ?        → бас тарту: "Аудитория табылмады"
  ├─ startTime >= endTime?           → бас тарту: "Уақыт аралығы дұрыс емес"
  ├─ candidate.id қайталана ма?      → бас тарту: "id қайталанады"
  ├─ isRoomAvailable() == false?     → бас тарту: "Уақыт аралықтары қабаттасады"
  ▼
Нәтиже: { success: true, bookings: [...bookings, candidate], error: null }
```
Бас тартқанда `{ success: false, bookings (бастапқы), error }` қайтады.

## Қабылданған шешімдер
- Деректер жеке модульде, функциялар оларды параметр ретінде алады — функциялар таза, тестілеуге оңай.
- `console.log` тек main.js ішінде; бизнес-логика нәтиже қайтарады.
- Брондау `roomId` арқылы аудиторияға сілтейді, аудитория объектісі көшірілмейді.
- Уақыт минутқа айналдырылып салыстырылады; қабаттасу шарты: `start < басқа.end && басқа.start < end`, сондықтан 11:30–11:30 қабаттасу емес.
- `createBooking` жаңа массив қайтарады (`[...bookings, candidate]`), бастапқы массив өзгермейді; қабаттасуды тек `isRoomAvailable` тексереді (код қайталанбайды).
