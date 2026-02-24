# Weather App

## Overview
A real-time Weather App built with pure HTML, CSS, and JavaScript that fetches
live weather data from the OpenWeatherMap API and displays temperature, humidity,
wind speed, visibility, and weather conditions for any city in the world.

## Technologies Used
- HTML5
- CSS3 (Flexbox, Grid, Glassmorphism, Animations)
- JavaScript (ES6+, Fetch API, Geolocation API)
- OpenWeatherMap API (free tier)
- Font Awesome Icons
- Google Fonts (Poppins)

## Features
- Real-time weather data for any city worldwide
- Auto-detect current location via browser Geolocation API
- Display: temperature, feels like, humidity, wind speed, visibility
- °C / °F toggle with smooth animation
- Dynamic weather icons from OpenWeatherMap
- Live date and time display
- Default city on load (London) — never loads empty
- Full error handling: city not found, network error, location denied, invalid API key
- Responsive design — flawless on mobile and desktop
- Glassmorphism UI with animated transitions

## How to Run
1. Clone the repo
2. Get a free API key from https://openweathermap.org/api
3. Open `script.js` and replace `YOUR_API_KEY_HERE` with your actual API key
4. Open `index.html` in any modern browser
5. No installation, no server, no dependencies required

## Results
[Screenshots available in /screenshots folder]

## Future Improvements
- Add 5-day forecast section
- Add hourly forecast chart using Chart.js
- Add animated weather backgrounds (rain, snow, sun particles)
- Deploy to GitHub Pages for live access
- Add air quality index (AQI) data
- Add UV index display
