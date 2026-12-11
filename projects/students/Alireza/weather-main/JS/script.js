


let currentUnit = "metric";
let currentCity = "Tehran";

const $ = id => document.getElementById(id);

// نمایش پیام
function showToast(message) {
    const toast = $("toast");

    if (!toast) {
        alert(message);
        return;
    }

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// آیکون وضعیت آب و هوا
function getWeatherIcon(code) {
    const icons = {
        0: "☀️",
        1: "🌤️",
        2: "⛅",
        3: "☁️",
        45: "🌫️",
        48: "🌫️",
        51: "🌦️",
        53: "🌦️",
        55: "🌧️",
        56: "🌧️",
        57: "🌧️",
        61: "🌧️",
        63: "🌧️",
        65: "🌧️",
        66: "🌧️",
        67: "🌧️",
        71: "❄️",
        73: "❄️",
        75: "❄️",
        77: "❄️",
        80: "🌦️",
        81: "🌧️",
        82: "🌧️",
        85: "🌨️",
        86: "🌨️",
        95: "⛈️",
        96: "⛈️",
        99: "⛈️"
    };

    return icons[code] || "🌤️";
}

// توضیحات آب و هوا
function getWeatherDescription(code) {
    const descriptions = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Slight snow",
        73: "Moderate snow",
        75: "Heavy snow",
        80: "Rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        85: "Snow showers",
        86: "Heavy snow showers",
        95: "Thunderstorm",
        96: "Thunderstorm with hail",
        99: "Heavy thunderstorm"
    };

    return descriptions[code] || "Unknown weather";
}

// تبدیل دما
function temperature(value) {
    return Math.round(value) +
        (currentUnit === "metric" ? "°C" : "°F");
}

// تبدیل زمان
function formatTime(dateString) {
    return new Date(dateString).toLocaleTimeString(
        "en-US",
        {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }
    );
}

// تبدیل روز
function formatDay(dateString) {
    return new Date(dateString).toLocaleDateString(
        "en-US",
        {
            weekday: "long"
        }
    );
}

// تبدیل نام شهر به مختصات
async function getCityCoordinates(city) {
    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Geocoding API error");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found!");
    }

    return data.results[0];
}

// دریافت اطلاعات آب و هوا
async function fetchWeather(city) {
    try {
        showToast("Loading weather...");

        const location = await getCityCoordinates(city);

        const unit = currentUnit === "metric"
            ? "celsius"
            : "fahrenheit";

        const windUnit = currentUnit === "metric"
            ? "kmh"
            : "mph";

        const url =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,wind_speed_10m_max&temperature_unit=${unit}&wind_speed_unit=${windUnit}&timezone=auto&forecast_days=5`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather API error");
        }

        const data = await response.json();

        currentCity = city;

        displayWeather(data, location);
        displayHourly(data);
        displayDaily(data);

    } catch (error) {
        showToast(error.message);
        console.error(error);
    }
}

// نمایش آب و هوای فعلی
function displayWeather(data, location) {
    const current = data.current;

    $("cityName").textContent = location.name;
    $("country").textContent = location.country || "";

    $("temperature").textContent =
        temperature(current.temperature_2m);

    $("description").textContent =
        getWeatherDescription(current.weather_code);

    $("weatherIcon").textContent =
        getWeatherIcon(current.weather_code);

    $("feelsLike").textContent =
        temperature(current.apparent_temperature);

    $("minMax").textContent =
        `${temperature(data.daily.temperature_2m_min[0])} / ${temperature(data.daily.temperature_2m_max[0])}`;

    $("humidity").textContent =
        current.relative_humidity_2m + "%";

    $("wind").textContent =
        Math.round(current.wind_speed_10m) +
        (currentUnit === "metric" ? " km/h" : " mph");

    $("pressure").textContent =
        Math.round(current.pressure_msl) + " hPa";

    $("clouds").textContent =
        current.cloud_cover + "%";

    $("visibility").textContent = "N/A";

    $("sunrise").textContent =
        formatTime(data.daily.sunrise[0]);

    // نمایش زمان غروب در صورت وجود المان
    if ($("sunset")) {
        $("sunset").textContent =
            formatTime(data.daily.sunset[0]);
    }
}

// پیش بینی ساعتی
function displayHourly(data) {
    const container = $("hourlyForecast");

    const times = data.hourly.time;
    const temperatures = data.hourly.temperature_2m;
    const codes = data.hourly.weather_code;

    const currentIndex = times.findIndex(
        time => time >= data.current.time
    );

    const startIndex = Math.max(currentIndex, 0);

    container.innerHTML = times
        .slice(startIndex, startIndex + 8)
        .map((time, index) => {
            const i = startIndex + index;

            return `
                <div class="hour-card">
                    <p>${formatTime(time)}</p>

                    <div class="icon">
                        ${getWeatherIcon(codes[i])}
                    </div>

                    <h3>${temperature(temperatures[i])}</h3>
                </div>
            `;
        })
        .join("");
}

// پیش بینی روزانه
function displayDaily(data) {
    const container = $("dailyForecast");

    const daily = data.daily;

    container.innerHTML = daily.time.map(
        (date, index) => {
            const day = index === 0
                ? "Today"
                : formatDay(date);

            return `
                <div class="day-card">

                    <p>${day}</p>

                    <div class="day-weather">
                        <span>
                            ${getWeatherIcon(daily.weather_code[index])}
                        </span>

                        <strong>
                            ${getWeatherDescription(daily.weather_code[index])}
                        </strong>
                    </div>

                    <strong>
                        ${temperature(daily.temperature_2m_max[index])}
                        /
                        ${temperature(daily.temperature_2m_min[index])}
                    </strong>

                    <p class="wind-column">
                        💨 ${Math.round(daily.wind_speed_10m_max[index])}
                        ${currentUnit === "metric" ? "km/h" : "mph"}
                    </p>

                </div>
            `;
        }
    ).join("");
}

// دکمه جستجوی شهر
$("searchBtn").addEventListener("click", () => {
    const city = $("cityInput").value.trim();

    if (city) {
        fetchWeather(city);
    } else {
        showToast("Please enter a city name!");
    }
});

// جستجو با کلید Enter
$("cityInput").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        $("searchBtn").click();
    }
});

// تغییر واحد دما
$("unitBtn").addEventListener("click", () => {
    currentUnit =
        currentUnit === "metric"
            ? "imperial"
            : "metric";

    $("unitBtn").textContent =
        currentUnit === "metric"
            ? "°C / °F"
            : "°F / °C";

    fetchWeather(currentCity);
});

// نمایش تاریخ امروز
$("todayDate").textContent =
    new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });

// اجرای اولیه
fetchWeather(currentCity);


