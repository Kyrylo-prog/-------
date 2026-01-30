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

export const filterTodayHourly = (forecastList, timezoneOffsetSeconds = 0, now = new Date()) => {
  const offsetMs = timezoneOffsetSeconds * 1000;
  const localNow = new Date(now.getTime() + offsetMs);
  const localDate = localNow.toISOString().slice(0, 10);

  const byLocalDay = forecastList.filter((item) => {
    if (!item.dt) return false;
    const localItemDate = new Date(item.dt * 1000 + offsetMs).toISOString().slice(0, 10);
    return localItemDate === localDate;
  });

  if (byLocalDay.length >= 3) {
    return byLocalDay;
  }

  const remaining = forecastList.filter((item) => !byLocalDay.includes(item));
  const needed = 3 - byLocalDay.length;
  return [...byLocalDay, ...remaining.slice(0, Math.max(0, needed))];
};
