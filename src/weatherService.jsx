const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "09d7d6c157f75e2fd14c9501d70a24dd";

export async function getWeatherInfo(city) {
  let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
  let jsonResponse = await response.json();

  if (jsonResponse.cod !== 200) {
    throw new Error(jsonResponse.message);
  }

  return {
    city: jsonResponse.name,
    temp: jsonResponse.main.temp,
    tempMin: jsonResponse.main.temp_min,
    tempMax: jsonResponse.main.temp_max,
    description: jsonResponse.weather[0].description,
    humidity: jsonResponse.main.humidity,
    feelsLike: jsonResponse.main.feels_like,
  };
}
