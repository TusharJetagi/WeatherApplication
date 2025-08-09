const cityInput = document.getElementById("city-input");
const button = document.getElementById("get-weather-btn");
const resultDiv = document.getElementById("weather-result");
const error = document.querySelector(".city-name-error");

resultDiv.innerHTML = `<p style = "color:#808080; text-align:center">Type a city name and press Enter to see the weather ☀️</p>`;

async function getWeather() {
  try {
    const city = cityInput.value.trim();
    console.log("City value:", city);

    if (city === "") {
      error.innerText = `please enter city name`;
      return;
    }

    resultDiv.innerHTML = `<p>Loading...</p>`;

    const API_KEY = "3d4f520e0b949dd082c6e81e13be289b";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    // Fetch weather data
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found!!");
    }

    const data = await response.json();

    // Extract needed data
    console.log(data);
    const name = data.name;
    const country = data.sys.country;
    const temp = data.main.temp;
    const desc = data.weather[0].description;
    const icon = data.weather[0].icon;

    resultDiv.innerHTML = `
      <h2>${name}, ${country}</h2>
      <p>🌡️ ${Math.round(temp)}°C</p>
      <p>${desc}</p>
      <img src = "https://openweathermap.org/img/wn/${icon}@2x.png" alt="${desc}" >
      `;

    cityInput.value = "";
    error.innerText = "";
  } catch (error) {
    resultDiv.innerHTML = `<span style = "color:#808080">${error.message}</span>`;
  }
}

button.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getWeather();
  }
});
