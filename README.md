# SkyCast — Weather Dashboard

A lightweight, client-side weather dashboard built with vanilla HTML, CSS, and JavaScript. Search for any city to view current weather conditions and a multi-day forecast powered by the [Open-Meteo](https://open-meteo.com/) Geocoding and Forecast APIs.

## Features

- **City Search**: Search any city by name (loads **Chennai** by default on startup).
- **Current Weather Metrics**: Displays temperature, apparent ("feels like") temperature, relative humidity, wind speed, weather condition icon and summary, and local update time.
- **Multi-Day Forecast**: Renders daily forecast cards with weekday, date, weather condition, and high/low temperatures.
- **Automatic Timezone**: Uses `timezone=auto` so timestamps match the searched city's local time.
- **Concurrent Request Safety**: Ignores stale responses when a newer search is triggered before an earlier request completes.
- **Resilient Error Handling**: Handles unknown cities, non-OK HTTP responses, 10-second request timeouts (`AbortSignal.timeout`), and network failures with accessible status messages.
- **Responsive & Accessible UI**: Built with CSS Grid, keyboard focus indicators (`:focus-visible`), `role="status"` announcements, and `prefers-reduced-motion` support.

## Tech Stack

- **Markup & Styling**: HTML5, CSS3 (Grid, `@keyframes`, `prefers-reduced-motion`)
- **Logic**: Vanilla JavaScript (ES6+, Fetch API, `URLSearchParams`, `AbortSignal.timeout`)
- **APIs**: [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) & [Open-Meteo Weather Forecast API](https://open-meteo.com/en/docs)
- **Typography**: Google Fonts (`Manrope`, `Unbounded`)

## Prerequisites

- A modern web browser with support for `fetch`, `AbortSignal.timeout`, and CSS Grid
- Internet access for Open-Meteo API requests and Google Fonts

## Installation & Usage

1. Clone the repository:

   ```bash
   git clone https://github.com/nfsprogramming/Weather-Dashboard.git
   cd Weather-Dashboard
   ```

2. Open `index.html` directly in your browser, or serve the directory with any static file server:

   ```bash
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000`.

## Configuration

No API key, `.env` file, or build step is required. Open-Meteo is free for non-commercial use.

## Project Structure

```text
.
├── app.js          # Geocoding, weather fetching, DOM rendering, and error handling
├── index.html      # Semantic HTML structure and search form
├── style.css       # Responsive grid layout, gradient theme, and animations
├── LICENSE         # MIT License
├── README.md       # Project documentation
└── .gitignore      # Git ignore rules
```

## Testing & Build

This project is a zero-dependency static web application with no build pipeline or automated test suite. Verify changes by opening `index.html` in a browser and testing city searches, error states (e.g., invalid city name), and responsive layout.

## Download / Releases

Packaged static web archives (`skycast-weather-dashboard-v*.zip`) with SHA-256 checksums are available on the [Releases](https://github.com/nfsprogramming/Weather-Dashboard/releases) page.

## Limitations

- Requires an active internet connection to query `geocoding-api.open-meteo.com`, `api.open-meteo.com`, and Google Fonts.
- Geocoding queries use `count=1`, returning the top matching location for the entered city name.
- Daily forecast dates are formatted using the `en-IN` locale.

## Contributing

Contributions are welcome. Fork the repository, make your changes, and open a pull request.

## License

This project is licensed under the [MIT License](LICENSE).
