const weatherInfo = document.getElementById("weatherInfo");

//  Fetch weather info
async function getWeather() {
  const city = document.getElementById("city").value || "London";
  const apiKey = "dd63978b91724761b89163940250410";
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  weatherInfo.innerHTML = `<div class="loader"></div>`; // show loader

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data.location) {
      throw new Error("City not found");
    }

    weatherInfo.innerHTML = `
      <div class="weather-card">
        <h2>${data.location.name}, ${data.location.country}</h2>
        <img class="icon" src="https:${data.current.condition.icon}" alt="weather icon" />
        <div class="temp">${data.current.temp_c}°C</div>
        <p>${data.current.condition.text}</p>
        <p>🌬️ Wind: ${data.current.wind_kph} kph</p>
        <p>💧 Humidity: ${data.current.humidity}%</p>
      </div>
    `;
    weatherInfo.classList.add("show");
  } catch (error) {
    weatherInfo.innerHTML = `<p>⚠️ City not found. Try again.</p>`;
  }
}

// Toggle dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const btn = document.querySelector(".toggle-btn");
  btn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
}

// Load default weather on page load
window.onload = getWeather;
