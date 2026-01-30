const OPEN_WEATHER_BASE = 'https://api.openweathermap.org/data/2.5';

const getApiKey = () => {
  const key = process.env.NEXT_PUBLIC_OPEN_WEATHER_KEY;
  if (!key) {
    throw new Error('Missing NEXT_PUBLIC_OPEN_WEATHER_KEY');
  }
  return key;
};

const toQuery = (params) =>
  Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');

export const fetchCurrentWeatherByCity = async (city) => {
  const apiKey = getApiKey();
  const url = `${OPEN_WEATHER_BASE}/weather?${toQuery({ q: city, appid: apiKey, units: 'metric' })}`;
  const response = await fetch(url);

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Failed to fetch weather');
  }

  return response.json();
};

export const fetchHourlyForecast = async ({ lat, lon }) => {
  const apiKey = getApiKey();
  const url = `${OPEN_WEATHER_BASE}/forecast?${toQuery({ lat, lon, appid: apiKey, units: 'metric' })}`;
  const response = await fetch(url);

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Failed to fetch forecast');
  }

  return response.json();
};

export const filterTodayHourly = (forecastList, now = new Date()) => {
  const today = now.toISOString().slice(0, 10);
  return forecastList.filter((item) => item.dt_txt?.startsWith(today));
};
