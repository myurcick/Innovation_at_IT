# GroupHub

Конструктор студентського дашборда на React + Vite із Node.js API та локальним JSON-сховищем.

Встановіть залежності й запустіть API та фронтенд у двох терміналах:

    npm install
    npm run server
    npm run dev

API доступне на `http://127.0.0.1:3001`; Vite проксує запити `/api` до нього. Дані групи зберігаються у `server/data.json` і створюються з демо-прикладів під час першого запуску. Для іншого розташування файлу вкажіть `GROUPHUB_DATA_FILE`; порт можна змінити через `PORT`.

Основні маршрути: `GET /api/health`, `GET /api/group-data`, `POST /api/group-data/{schedule|deadlines|resources}` і `DELETE /api/group-data/{collection}/{id}`. Записи перевіряються сервером перед збереженням.

Адміністрування доступне без автентифікації в демо-режимі. Не розгортайте цей API в публічному доступі без додавання автентифікації та авторизації.

Структура: `pages/` — екрани, `components/widgets/` — по файлу на віджет (+ `registry.js`),
`components/admin/` — панель старости, `hooks/` — drag/resize і стан віджетів,
`data/` — клієнтський стан групи, `server/` — API та сховище, `utils/` — дати й логіка пар.
