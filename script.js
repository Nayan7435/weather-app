let search = document.getElementById("search");

search.addEventListener("click", async function () {

    let city = document.getElementById("city").value;

    let apiKey = "f5f00ea4197d5d25521a716e6ccadcca";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);

    let data = await response.json();

    let weatherResult = document.getElementById("result");

    weatherResult.classList.remove("hidden");

    // ERROR HANDLING
    if (data.cod == "404") {

        weatherResult.innerHTML = `
            <p class="text-red-400 text-center text-xl">
                City Not Found ❌
            </p>
        `;

        return;
    }

    weatherResult.innerHTML = `
        <h2 class="text-3xl font-bold mb-4 text-center">
            ${data.name}
        </h2>

        <div class="space-y-3 text-lg">

            <p>🌡 Temperature:
                <span class="font-semibold">
                    ${data.main.temp}°C
                </span>
            </p>

            <p>☁ Weather:
                <span class="font-semibold capitalize">
                    ${data.weather[0].description}
                </span>
            </p>

            <p>💧 Humidity:
                <span class="font-semibold">
                    ${data.main.humidity}%
                </span>
            </p>

            <p>🌬 Wind Speed:
                <span class="font-semibold">
                    ${data.wind.speed} km/h
                </span>
            </p>

        </div>
    `;

});