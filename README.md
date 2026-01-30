# Weather Cities SPA (Next.js)

SPA для відображення погоди в обраних містах з OpenWeather API. Дані зберігаються у LocalStorage, список міст відновлюється після перезавантаження, а погода оновлюється при старті.

## Функціонал
- Список міст у вигляді карток.
- Детальна сторінка міста з графіком температури за сьогодні (на основі погодинного прогнозу).
- Додавання / видалення міст.
- Оновлення погоди для окремого міста або для всіх.
- Збереження у LocalStorage.

## Технології
- Next.js (pages router)
- Zustand (state manager)
- SCSS
- Jest + Testing Library

## Як запустити локально
1. Створіть `.env.local` на основі `.env.local.example`:
   ```
   NEXT_PUBLIC_OPEN_WEATHER_KEY=YOUR_KEY
   ```
2. Встановіть залежності:
   ```
   npm install
   ```
3. Запустіть дев-сервер:
   ```
   npm run dev
   ```

## Як працює
- Додавання міста запускає запит до OpenWeather і зберігає дані в Zustand + LocalStorage.
- Після перезавантаження список міст відновлюється з LocalStorage, і одразу виконується оновлення даних по кожному місту.
- Картка міста клікабельна та веде на детальну сторінку `/city/[id]`.
- На детальній сторінці виконується запит погодинного прогнозу і будується простий графік температур за поточний день.

## Як перевірити тести
```
npm test
```

## Деплой на Vercel
1. Запуште проєкт у GitHub.
2. У Vercel створіть новий проєкт і підключіть репозиторій.
3. Додайте env var `NEXT_PUBLIC_OPEN_WEATHER_KEY`.
4. Натисніть Deploy.

## Деплой на Netlify
1. Запуште проєкт у GitHub.
2. У Netlify створіть new site from Git.
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Додайте env var `NEXT_PUBLIC_OPEN_WEATHER_KEY`.
6. Deploy site.

> Порада: якщо використовуєте Netlify з Next.js, можна підключити Netlify Next Runtime (за бажанням).
