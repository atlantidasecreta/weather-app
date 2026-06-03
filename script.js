// Configuración de la API de OpenWeatherMap
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // Reemplaza con tu clave API
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Elementos del DOM
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const geolocationBtn = document.getElementById('geolocationBtn');
const currentWeatherDiv = document.getElementById('currentWeather');
const forecastContainer = document.getElementById('forecastContainer');

// Event Listeners
searchBtn.addEventListener('click', searchWeather);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchWeather();
});
geolocationBtn.addEventListener('click', getWeatherByGeolocation);

// Obtener clima al cargar la página (ubicación automática)
window.addEventListener('load', () => {
    getWeatherByGeolocation();
});

/**
 * Buscar clima por nombre de ciudad
 */
function searchWeather() {
    const city = searchInput.value.trim();
    if (city === '') {
        showError('Por favor ingresa una ciudad');
        return;
    }
    getWeatherByCity(city);
}

/**
 * Obtener clima por geolocalización
 */
function getWeatherByGeolocation() {
    if (!navigator.geolocation) {
        showError('Geolocalización no disponible en tu navegador');
        return;
    }

    currentWeatherDiv.innerHTML = '<div class="weather-loading">Obteniendo ubicación...</div>';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            getWeatherByCoordinates(latitude, longitude);
        },
        (error) => {
            console.error('Error de geolocalización:', error);
            showError('No se pudo obtener tu ubicación. Intenta buscar una ciudad.');
        }
    );
}

/**
 * Obtener clima por nombre de ciudad
 */
async function getWeatherByCity(city) {
    try {
        currentWeatherDiv.innerHTML = '<div class="weather-loading">Buscando clima para ' + city + '...</div>';

        const response = await fetch(
            `${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
        );

        if (!response.ok) {
            throw new Error('Ciudad no encontrada');
        }

        const data = await response.json();
        displayCurrentWeather(data);
        getForecast(data.coord.lat, data.coord.lon);
        searchInput.value = '';
    } catch (error) {
        showError(error.message);
    }
}

/**
 * Obtener clima por coordenadas
 */
async function getWeatherByCoordinates(latitude, longitude) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=es`
        );

        if (!response.ok) {
            throw new Error('No se pudo obtener el clima');
        }

        const data = await response.json();
        displayCurrentWeather(data);
        getForecast(latitude, longitude);
    } catch (error) {
        showError(error.message);
    }
}

/**
 * Obtener pronóstico de 5 días
 */
async function getForecast(latitude, longitude) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/forecast?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=es`
        );

        if (!response.ok) {
            throw new Error('No se pudo obtener el pronóstico');
        }

        const data = await response.json();
        displayForecast(data.list);
    } catch (error) {
        console.error('Error al obtener pronóstico:', error);
    }
}

/**
 * Mostrar clima actual
 */
function displayCurrentWeather(data) {
    const { name, sys, main, weather, wind, clouds, visibility } = data;
    const weatherIcon = getWeatherIcon(weather[0].main);
    const feelsLike = main.feels_like;
    const country = sys.country;

    const html = `
        <div class="weather-content">
            <div class="weather-main">
                <div class="city-name">${name}, ${country}</div>
                <div class="temperature">${Math.round(main.temp)}°C</div>
                <div class="weather-description">${weather[0].description.charAt(0).toUpperCase() + weather[0].description.slice(1)}</div>
                <div class="weather-details">
                    <div><strong>Sensación térmica:</strong> ${Math.round(feelsLike)}°C</div>
                    <div><strong>Humedad:</strong> ${main.humidity}%</div>
                    <div><strong>Presión:</strong> ${main.pressure} mb</div>
                    <div><strong>Viento:</strong> ${Math.round(wind.speed)} m/s</div>
                    <div><strong>Nubosidad:</strong> ${clouds.all}%</div>
                    <div><strong>Visibilidad:</strong> ${(visibility / 1000).toFixed(1)} km</div>
                </div>
            </div>
            <div class="weather-icon">${weatherIcon}</div>
        </div>
    `;

    currentWeatherDiv.innerHTML = html;
}

/**
 * Mostrar pronóstico de 5 días
 */
function displayForecast(forecastList) {
    // Agrupar pronósticos por día (cada 24 horas)
    const dailyForecasts = {};

    forecastList.forEach((item) => {
        const date = new Date(item.dt * 1000).toLocaleDateString('es-ES', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });

        if (!dailyForecasts[date]) {
            dailyForecasts[date] = item;
        }
    });

    // Mostrar solo los primeros 5 días
    let html = '';
    let count = 0;
    for (const date in dailyForecasts) {
        if (count >= 5) break;
        const forecast = dailyForecasts[date];
        const icon = getWeatherIcon(forecast.weather[0].main);
        const tempMax = Math.round(forecast.main.temp_max);
        const tempMin = Math.round(forecast.main.temp_min);
        const description = forecast.weather[0].description;

        html += `
            <div class="forecast-card">
                <div class="forecast-date">${date}</div>
                <div class="forecast-icon">${icon}</div>
                <div class="forecast-temp">
                    <span class="forecast-temp-max">Máx: ${tempMax}°</span>
                    <span class="forecast-temp-min">Mín: ${tempMin}°</span>
                </div>
                <div class="forecast-description">${description}</div>
            </div>
        `;
        count++;
    }

    forecastContainer.innerHTML = html;
}

/**
 * Obtener emoji según el tipo de clima
 */
function getWeatherIcon(weatherMain) {
    const iconMap = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Smoke': '💨',
        'Haze': '🌫️',
        'Dust': '🌪️',
        'Fog': '🌫️',
        'Sand': '🌪️',
        'Ash': '💨',
        'Squall': '💨',
        'Tornado': '🌪️'
    };
    return iconMap[weatherMain] || '🌤️';
}

/**
 * Mostrar mensaje de error
 */
function showError(message) {
    const errorHtml = `
        <div class="error-message">
            <strong>Error:</strong> ${message}
        </div>
    `;
    currentWeatherDiv.innerHTML = errorHtml;
    forecastContainer.innerHTML = '';
}

// Validación inicial
if (API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
    showError('⚠️ Por favor configura tu clave API de OpenWeatherMap en script.js');
}