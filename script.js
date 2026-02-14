// Прогноз погоды — OpenWeather API
// API ключ хранится на сервере в .env, в браузере используется прокси /api/weather

const chooseCity = document.querySelector(".choose-city");

function loadWeather(cityId) {
  if (!cityId) return;
  fetch(`/api/weather?id=${cityId}`)
    .then(function (resp) {
      return resp.json();
    })
    .then(function (data) {
      if (data.error || !data.main) {
        console.error("Ошибка API:", data.error || data.message || data);
        return;
      }
      if (data.cod && data.cod !== 200) {
        console.error("Ошибка API:", data.message || data);
        return;
      }
      showWeather(data);
    })
    .catch(function (err) {
      console.error("Ошибка запроса:", err);
    });
}

// Загрузка погоды по умолчанию (Москва) при открытии страницы
loadWeather("524894");

function showWeather(elem) {
  console.log(elem);
  let time = new Date();
  let temperature = Math.round(elem.main.temp - 273);
  const temperatureBlock = document.querySelector(".temperature");

  if (temperature > 25) temperatureBlock.style.color = "red";
  else if (temperature <= 25 && temperature > 15) temperatureBlock.style.color = "green";
  else if (temperature <= 15 && temperature > 5) temperatureBlock.style.color = "rgb(49, 60, 176)";
  else temperatureBlock.style.color = "white";

  document.querySelector(".city-location").textContent = elem.name;
  temperatureBlock.innerHTML = `${temperature} &degC`;
  document.querySelector(".city-time").textContent = time.toLocaleDateString();
  document.querySelector(".cloudly").textContent = elem.weather[0]["description"];
  document.querySelector(
    ".cloudly-img"
  ).innerHTML = `<img src='https://openweathermap.org/img/wn/${elem.weather[0]["icon"]}@2x.png'>`;
  document.querySelector(".humidity").textContent = `влажность ${elem.main.humidity}%`;
  document.querySelector(".wind").textContent = `скорость ветра ${elem.wind.speed}м/с`;
}

chooseCity.onchange = function () {
  const cityId = this.value;
  if (!cityId) return;
  loadWeather(cityId);
};
