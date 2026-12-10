
const cityInput = document.getElementById("cityInput");

async function getWeather() {

    const city = cityInput.value.trim();
    const message = document.getElementById("message");

    if (!city) {
        message.textContent = "لطفاً نام شهر را وارد کن!";
        return;
    }

    message.textContent = "در حال دریافت اطلاعات...";

    try {

        // پیدا کردن شهر
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fa&format=json`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("شهر پیدا نشد!");
        }

        const location = geoData.results[0];

        // دریافت اطلاعات آب و هوا
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
        );

        const weatherData = await weatherResponse.json();

        const weather = weatherData.current;

        // نمایش اطلاعات
        document.getElementById("cityName").textContent =
            location.name;

        document.getElementById("temperature").textContent =
            weather.temperature_2m + "°C";

        document.getElementById("humidity").textContent =
            weather.relative_humidity_2m + "%";

        document.getElementById("wind").textContent =
            weather.wind_speed_10m + " km/h";

        document.getElementById("feels").textContent =
            weather.apparent_temperature + "°C";

        // تعیین وضعیت هوا
        const code = weather.weather_code;

        let description = "";
        let icon = "";

        if (code === 0) {
            description = "آسمان صاف";
            icon = "☀️";
        } else if (code <= 3) {
            description = "نیمه ابری";
            icon = "🌤️";
        } else if (code <= 48) {
            description = "مه آلود";
            icon = "🌫️";
        } else if (code <= 67) {
            description = "بارانی";
            icon = "🌧️";
        } else if (code <= 77) {
            description = "برفی";
            icon = "❄️";
        } else if (code <= 82) {
            description = "رگبار باران";
            icon = "🌦️";
        } else if (code <= 86) {
            description = "رگبار برف";
            icon = "🌨️";
        } else {
            description = "طوفانی";
            icon = "⛈️";
        }

        document.getElementById("description").textContent =
            description;

        document.getElementById("weatherIcon").textContent =
            icon;

        message.textContent = "اطلاعات با موفقیت دریافت شد!";

    } catch (error) {

        message.textContent =
            error.message || "خطا در دریافت اطلاعات آب و هوا!";

    }
}

// جستجو با دکمه Enter
cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
