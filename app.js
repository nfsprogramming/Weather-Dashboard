const $ = id => document.getElementById(id);
let latest = 0; // ignores slow replies from an older search

async function getJSON(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`The weather service returned error ${res.status}. Try again shortly.`);
  return res.json();
}

function describe(code) {
  if (code === 0) return ['☀️', 'Clear sky'];
  if (code <= 3) return ['⛅', 'Cloudy'];
  if (code <= 48) return ['🌫️', 'Fog'];
  if (code <= 67) return ['🌧️', 'Rain'];
  if (code <= 77) return ['❄️', 'Snow'];
  if (code <= 82) return ['🌦️', 'Rain showers'];
  if (code <= 86) return ['🌨️', 'Snow showers'];
  return ['⛈️', 'Thunderstorm'];
}

function el(tag, ...kids) {
  const e = document.createElement(tag);
  e.append(...kids);
  return e;
}

function render(place, { current, current_units: units, daily }) {
  const [icon, text] = describe(current.weather_code);
  $('place').textContent = [place.name, place.admin1, place.country].filter(Boolean).join(', ');
  $('icon').textContent = icon;
  $('summary').textContent = `${text}, updated ${current.time.replace('T', ' ')} local time`;
  const metrics = [['Temperature', 'temperature_2m'], ['Feels like', 'apparent_temperature'],
    ['Humidity', 'relative_humidity_2m'], ['Wind speed', 'wind_speed_10m']];
  $('metrics').replaceChildren(...metrics.map(([label, key]) =>
    el('div', el('dt', label), el('dd', `${current[key]} ${units[key]}`))));
  $('days').replaceChildren(...daily.time.map((date, i) => el('li',
    el('strong', new Date(date + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' })),
    el('div', describe(daily.weather_code[i]).join(' ')),
    el('div', `${daily.temperature_2m_max[i]}° / ${daily.temperature_2m_min[i]}°`))));
  $('result').hidden = false;
}

async function search(city) {
  const request = ++latest;
  $('status').textContent = 'Loading…';
  $('result').hidden = true;
  try {
    const geo = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(city)}`);
    const place = geo.results?.[0];
    if (!place) throw new Error(`No city found for “${city}”. Check the spelling.`);
    const data = await getJSON('https://api.open-meteo.com/v1/forecast?' + new URLSearchParams({
      latitude: place.latitude, longitude: place.longitude, timezone: 'auto',
      current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min'
    }));
    if (request !== latest) return;
    render(place, data);
    $('status').textContent = '';
  } catch (error) {
    if (request !== latest) return;
    $('status').textContent =
      error.name === 'TimeoutError' ? 'The request took too long. Try again.' :
      error instanceof TypeError ? 'Could not load the weather. Check your internet connection.' :
      error.message;
  }
}

$('search').addEventListener('submit', e => {
  e.preventDefault();
  const city = $('city').value.trim();
  if (city) search(city);
});
search($('city').value);
