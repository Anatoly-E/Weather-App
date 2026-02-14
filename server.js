const express = require("express");
const https = require("https");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Проверка наличия API ключа
if (!process.env.API_KEY) {
  console.error(
    "Ошибка: API_KEY не найден. Создайте файл .env с содержимым: API_KEY=ваш_ключ"
  );
  process.exit(1);
}

// Статические файлы (index.html, style.css, script.js)
app.use(express.static(__dirname));

// Прокси-эндпоинт для OpenWeather API — ключ остаётся на сервере
app.get("/api/weather", (req, res) => {
  const { id } = req.query;
  if (!id) {
    return res.status(400).json({ error: "Не указан id города" });
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?id=${id}&lang=ru&appid=${process.env.API_KEY}`;

  https
    .get(url, (apiRes) => {
      let body = "";
      apiRes.on("data", (chunk) => (body += chunk));
      apiRes.on("end", () => {
        try {
          const data = JSON.parse(body);
          if (apiRes.statusCode !== 200) {
            return res.status(apiRes.statusCode).json(data);
          }
          res.json(data);
        } catch (err) {
          console.error("Ошибка парсинга ответа:", err);
          res.status(500).json({ error: "Ошибка сервера" });
        }
      });
    })
    .on("error", (err) => {
      console.error("Ошибка запроса к OpenWeather:", err);
      res.status(500).json({ error: "Ошибка сервера" });
    });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
