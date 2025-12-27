// Replace with your OpenWeatherMap API key
const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const weatherInfo = document.getElementById('weatherInfo');
const errorDiv = document.getElementById('error');
const weatherIcon = document.getElementById('weatherIcon');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const description = document.getElementById('description');

// Function to fetch weather data
async function fetchWeather(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('City not found');
        }
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError();
    }
}

// Function to display weather data
function displayWeather(data) {
    const temp = Math.round(data.main.temp - 273.15); // Convert Kelvin to Celsius
    const weatherDesc = data.weather[0].description;
    const weatherMain = data.weather[0].main;

    cityName.textContent = data.name;
    temperature.textContent = `Temperature: ${temp}°C`;
    humidity.textContent = `Humidity: ${data.main.humidity}%`;
    description.textContent = `Weather: ${weatherDesc}`;

    // Set weather icon
    setWeatherIcon(weatherMain);

    // Set background
    setBackground(weatherMain);

    weatherInfo.classList.remove('hidden');
    errorDiv.classList.add('hidden');
}

// Function to set weather icon
function setWeatherIcon(weatherMain) {
    switch (weatherMain.toLowerCase()) {
        case 'clear':
            weatherIcon.textContent = '☀️';
            break;
        case 'rain':
        case 'drizzle':
            weatherIcon.textContent = '🌧️';
            break;
        case 'clouds':
            weatherIcon.textContent = '☁️';
            break;
        default:
            weatherIcon.textContent = '🌤️';
    }
}

// Function to set background
function setBackground(weatherMain) {
    document.body.className = ''; // Reset classes
    switch (weatherMain.toLowerCase()) {
        case 'clear':
            document.body.classList.add('sunny');
            break;
        case 'rain':
        case 'drizzle':
            document.body.classList.add('rainy');
            break;
        case 'clouds':
            document.body.classList.add('cloudy');
            break;
        default:
            document.body.classList.add('default');
    }
}

// Function to show error
function showError() {
    weatherInfo.classList.add('hidden');
    errorDiv.classList.remove('hidden');
}

// Event listener for search button
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        const url = `${BASE_URL}?q=${city}&appid=${API_KEY}`;
        fetchWeather(url);
    }
});

// Event listener for location button
locationBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
            fetchWeather(url);
        }, () => {
            showError();
        });
    } else {
        showError();
    }
});