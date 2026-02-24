// Replace 'YOUR_API_KEY_HERE' with your free OpenWeatherMap API key from https://openweathermap.org/api
const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const locationBtn = document.getElementById('location-btn');
const unitToggle = document.getElementById('unit-toggle');
const weatherDisplay = document.getElementById('weather-display');
const loadingSection = document.getElementById('loading');
const errorCard = document.getElementById('error-card');
const inputMessage = document.getElementById('input-message');

// Weather Data State
let currentWeatherData = null;
let isCelsius = true;

/**
 * Fetch weather data by city name
 * @param {string} cityName 
 */
async function fetchWeatherByCity(cityName) {
    if (!cityName.trim()) {
        handleEmptyInput();
        return;
    }

    showLoading();
    try {
        const response = await fetch(`${BASE_URL}?q=${cityName}&units=metric&appid=${API_KEY}`);
        const data = await response.json();

        if (response.ok) {
            currentWeatherData = data;
            displayWeather(data);
        } else {
            if (response.status === 404) {
                showError("City not found. Please check the spelling and try again.");
            } else if (response.status === 401) {
                showError("Invalid API key. Please update your API key in script.js");
            } else {
                showError();
            }
        }
    } catch (error) {
        showError("Network error. Please check your connection.");
    }
}

/**
 * Fetch weather data by coordinates
 * @param {number} lat 
 * @param {number} lon 
 */
async function fetchWeatherByCoords(lat, lon) {
    showLoading();
    try {
        const response = await fetch(`${BASE_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
        const data = await response.json();

        if (response.ok) {
            currentWeatherData = data;
            displayWeather(data);
        } else {
            showError();
        }
    } catch (error) {
        showError("Network error. Please check your connection.");
    }
}

/**
 * Display weather data in the UI
 * @param {object} data 
 */
function displayWeather(data) {
    const { name, sys, weather, main, wind, visibility } = data;
    const country = sys.country;
    const description = weather[0].description;
    const iconCode = weather[0].icon;
    const temp = main.temp;
    const feelsLike = main.feels_like;
    const humidity = main.humidity;
    const windSpeedKmH = (wind.speed * 3.6).toFixed(1);
    const visibilityKm = (visibility / 1000).toFixed(1);

    // Update Elements
    document.getElementById('city-name').textContent = `${name}, ${country}`;
    document.getElementById('current-date').textContent = formatDate();
    document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    document.getElementById('weather-desc').textContent = description;
    
    // Set initial units based on toggle state
    updateTemperatureDisplay();

    document.getElementById('humidity').textContent = `${humidity}%`;
    document.getElementById('wind-speed').textContent = `${windSpeedKmH} km/h`;
    document.getElementById('visibility').textContent = `${visibilityKm} km`;

    // UI Transitions
    loadingSection.classList.add('hidden');
    errorCard.classList.add('hidden');
    weatherDisplay.classList.remove('hidden');
}

/**
 * Update temperature and feels-like values based on current unit
 */
function updateTemperatureDisplay() {
    if (!currentWeatherData) return;

    const tempCelsius = currentWeatherData.main.temp;
    const feelsLikeCelsius = currentWeatherData.main.feels_like;

    const tempElement = document.getElementById('temp-value');
    const feelsLikeElement = document.getElementById('feels-like');

    // Smooth transition effect for numbers
    tempElement.style.opacity = '0';
    
    setTimeout(() => {
        if (isCelsius) {
            tempElement.textContent = Math.round(tempCelsius);
            feelsLikeElement.textContent = `${Math.round(feelsLikeCelsius)}°C`;
        } else {
            const tempF = (tempCelsius * 9/5) + 32;
            const feelsLikeF = (feelsLikeCelsius * 9/5) + 32;
            tempElement.textContent = Math.round(tempF);
            feelsLikeElement.textContent = `${Math.round(feelsLikeF)}°F`;
        }
        tempElement.style.opacity = '1';
    }, 150);
}

/**
 * Toggle between Celsius and Fahrenheit
 */
function toggleTemperature() {
    isCelsius = !unitToggle.checked;
    updateTemperatureDisplay();
}

/**
 * Show loading state
 */
function showLoading() {
    weatherDisplay.classList.add('hidden');
    errorCard.classList.add('hidden');
    loadingSection.classList.remove('hidden');
}

/**
 * Show error state
 * @param {string} message 
 */
function showError(message) {
    loadingSection.classList.add('hidden');
    weatherDisplay.classList.add('hidden');
    
    if (message) {
        document.getElementById('error-message').textContent = message;
    } else {
        document.getElementById('error-message').textContent = "City not found. Please check the spelling and try again.";
    }
    
    errorCard.classList.remove('hidden');
}

/**
 * Handle empty input with shake animation
 */
function handleEmptyInput() {
    cityInput.classList.add('shake');
    inputMessage.classList.add('show');
    
    setTimeout(() => {
        cityInput.classList.remove('shake');
        inputMessage.classList.remove('show');
    }, 2000);
}

/**
 * Get current location using Geolocation API
 */
function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchWeatherByCoords(latitude, longitude);
            },
            () => {
                showError("Location access denied. Please search manually.");
            }
        );
    } else {
        showError("Geolocation is not supported by your browser.");
    }
}

/**
 * Format current date and time
 * @returns {string} 
 */
function formatDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true 
    };
    
    // Example: Tuesday, 24 Feb 2026 | 3:45 PM
    const formatted = now.toLocaleDateString('en-GB', options);
    return formatted.replace(', ', ' | ');
}

// Event Listeners
searchBtn.addEventListener('click', () => {
    fetchWeatherByCity(cityInput.value);
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchWeatherByCity(cityInput.value);
    }
});

locationBtn.addEventListener('click', getCurrentLocation);

unitToggle.addEventListener('change', () => {
    isCelsius = !unitToggle.checked;
    updateTemperatureDisplay();
});

// Initial Load
window.addEventListener('DOMContentLoaded', () => {
    cityInput.focus();
    fetchWeatherByCity('London');
});
