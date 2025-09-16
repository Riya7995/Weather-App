let apikey = "388307896e34a4ea8e93dcfeb5827c40";
let weatherBtn = document.querySelector("#weather-btn");
let weatherData = document.querySelector(".weather-data");
const getWeather = async () => {
  let cityName = document.querySelector("#cityName").value.trim();
  if (cityName === "") {
    weatherData.innerHTML = `<p>Please Enter  a City Name</p>`;
    return;
  }
  const api = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}&units=metric`;

  try {
    let response = await fetch(api);
    // console.log(response);
    if (!response.ok) {
      weatherData.innerHTML = `<p> City Not Found</p>`;
      return;
    }
    let data = await response.json();
    weatherData.innerHTML=`
    <h2>${data.name},${data.sys.country}</h2>
    <p>Temperature:${data.main.temp}°C</p>
    <p>Wind Speed:${data.wind.speed}m/s</p>
    <p>Weather Description:${data.weather[0].description}</p>`
  } catch (error) {
    console.log(error, "Something wents Wrong");
}
};
  

weatherBtn.addEventListener("click", getWeather);
