function getWeather() {
  const city = document.getElementById("city").value;

  if (city === "") {
    document.getElementById("result").innerText = "Please enter a city name";
    return;
  }

  document.getElementById("result").innerText = "Loading...";

  fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1")
    .then(response => response.json())
    .then(data => {
      if (!data.results) {
        document.getElementById("result").innerText = "City not found";
        return;
      }

      const lat = data.results[0].latitude;
      const lon = data.results[0].longitude;

      return fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=" +
        lat +
        "&longitude=" +
        lon +
        "&current_weather=true"
      );
    })
    .then(response => response.json())
    .then(weather => {
      const temp = weather.current_weather.temperature;
      document.getElementById("result").innerText =
        "Temperature: " + temp + "°C";
    })
    .catch(() => {
      document.getElementById("result").innerText = "Error fetching data";
    });
}
