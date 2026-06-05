const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

async function findLocation(city) {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("City lookup failed");
  }
  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error("City not found");
  }
  return data.results[0];
}

function getConditionText(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 67) return "Rainy";
  if (code <= 86) return "Thunderstorms";
  return "Cloudy";
}

export async function getWeather(city) {
  const location = await findLocation(city);
  const query = `${FORECAST_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
  const response = await fetch(query);
  if (!response.ok) {
    throw new Error("Weather fetch failed");
  }
  const data = await response.json();
  const current = data.current_weather;
  return {
    location: `${location.name}, ${location.country}`,
    temperature: current.temperature,
    windSpeed: current.windspeed,
    conditionCode: current.weathercode,
    conditionText: getConditionText(current.weathercode),
    daily: data.daily || {},
  };
}

export async function getForecast(city) {
  const location = await findLocation(city);
  const query = `${FORECAST_URL}?latitude=${location.latitude}&longitude=${location.longitude}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
  const response = await fetch(query);
  if (!response.ok) {
    throw new Error("Forecast fetch failed");
  }
  const data = await response.json();
  const daily = data.daily || {};
  return {
    daily: daily.time.map((date, index) => ({
      date,
      maxTemp: daily.temperature_2m_max[index],
      minTemp: daily.temperature_2m_min[index],
      condition: getConditionText(daily.weathercode[index]),
    })),
  };
}
