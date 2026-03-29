const apiKey = "b1c2147e3564812091a6b30f6f619082";

// Date
document.getElementById("date").innerText = new Date().toDateString();

// Fetch weather
async function getWeather() {
  const city = document.getElementById("city").value || document.getElementById("stateSelect").value;
  if (!city) return;

  fetchData(`q=${city}`);
  fetchForecast(city);
}

// Location
function getLocation() {
  navigator.geolocation.getCurrentPosition(pos => {
    fetchData(`lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
  });
}

// Weather data
async function fetchData(query) {
  loader.style.display = "block";
  weatherBox.style.display = "none";

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?${query}&appid=${apiKey}&units=metric`);
    const data = await res.json();

    cityName.innerText = data.name;
    temp.innerText = data.main.temp + " °C";
    desc.innerText = data.weather[0].description;
    humidity.innerText = "Humidity: " + data.main.humidity + "%";
    wind.innerText = "Wind: " + data.wind.speed;

    icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;

    loader.style.display = "none";
    weatherBox.style.display = "block";

  } catch {
    error.innerText = "Error fetching data";
  }
}

// Forecast
async function fetchForecast(city) {
  const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);
  const data = await res.json();

  let forecastHTML = "";

  for (let i = 0; i < data.list.length; i += 8) {
    const day = data.list[i];
    forecastHTML += `
      <div>
        <p>${new Date(day.dt_txt).toDateString().slice(0,3)}</p>
        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
        <p>${day.main.temp}°C</p>
      </div>
    `;
  }

  document.getElementById("forecast").innerHTML = forecastHTML;
}
function toggleTheme() {
  document.body.classList.toggle("dark");

  // Save mode
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}

// Load saved theme
window.onload = function () {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
};