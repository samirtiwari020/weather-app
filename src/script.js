const apikey = "61a7a8f4fd55dabdb6cd619e27232f09";

const searchbtn = document.querySelector('#search');
const searchInput = document.querySelector('#searchbar');

async function checkWeather(city) {
    try {
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.cod === "404") {
            alert("City not found!!");
            return;
        }
        console.log(data);
        document.getElementById("location").innerHTML = data.name;
        const date = new Date();
        document.getElementById("date").textContent = date.toLocaleDateString("en-US", {
            weekday: "long", month: "long", day: "numeric"
        });
        document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById("humidity-percent").textContent = `${data.main.humidity}%`;
        document.getElementById("wind-speed").textContent = `${data.wind.speed} km/h`;
        document.getElementById("feel").textContent = `${Math.round(data.main.feels_like)}°C`;
        document.getElementById("weather").textContent = data.weather[0].main;

        const weatherIcon = document.getElementById("weather-icon");
        const weatherType = data.weather[0].main.toLowerCase();
        if (weatherType.includes("clouds")) weatherIcon.src = "images/cloud.png";
        else if (weatherType.includes("rain")) weatherIcon.src = "images/rainy.png";
        else if (weatherType.includes("clear")) weatherIcon.src = "images/sun.png";
        else if (weatherType.includes("thunderstorm")) weatherIcon.src = "images/storm.png";
        else weatherIcon.src = "images/sun.png";

    } catch (err) {
        alert("Failed to fetch weather!");
        console.error(err);
    }
}

// Event listener for search button
searchbtn.addEventListener("click", () => {
    const city = searchInput.value.trim();
    if (city !== "") {
        checkWeather(city);
    }
});
searchInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        const city = searchInput.value.trim();
        if (city !== "") {
            checkWeather(city);
        }
    }
});
// Default city on page load
window.addEventListener("load", () => {
    checkWeather("allahabad");
});
