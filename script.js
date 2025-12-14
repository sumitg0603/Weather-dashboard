function AllTime(data) {
  let everyhour = "";
  data.forEach((hours) => {
    everyhour =
      everyhour +
      `<tr>
                <td>${hours.time}</td>
                <td>${hours.temp_c}<sup>°</sup>C</td>
            </tr>`;
  });
  return everyhour;
}

function mainDashboard(data) {
  document.querySelector(".box1 .Weather-pic").innerHTML = ` <img
            src="https:${data.current.condition.icon}"
            alt=""
            srcset=""
          /> <h2><span class="temp-c"></span></h2>`;
  document.querySelector(".temp-c").innerHTML =
    data.current.temp_c + "<sup>°</sup>C";
  document.querySelector(
    ".loct-name"
  ).innerHTML = `${data.location.name}  ${data.location.region}  ${data.location.country}`;
  document.querySelector(".condition").innerText = data.current.condition.text;
  document.querySelector(".last_updated").innerText = data.current.last_updated;
}

function next_14_days(data) {
  let nextdays = "";
  data.forEach((Aday) => {
    nextdays =
      nextdays +
      `<tr>
                <td>${Aday.date}</td>
                <td>${Aday.day.maxtemp_c}<sup>°</sup>C</td>
                <td>${Aday.day.mintemp_c}<sup>°</sup>C</td>
                <td>${Aday.day.avgtemp_c}<sup>°</sup>C</td>
                <td>${Aday.astro.sunrise}</td>
                <td>${Aday.astro.sunset}</td>
                <td>${Aday.day.daily_will_it_rain}%</td>
                </tr>`;
  });
  return nextdays;
}
//main Funcation
async function weather(city) {
  const api = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=e18ffbff7ecb4fd9be850908251412&q=${city}&days=14`
  );
  const data = await api.json();
  if (!api) {
    throw new Error("ok not true");
    return;
  }
  console.log(data);
  mainDashboard(data);
  document.querySelector(".box4 tbody").innerHTML = `<tr>
                <th>Date</th>
                <th>Max Temperature</th>
                <th>Min Temperature</th>
                <th>Avg Temperature</th>
                <th>Sun Rise</th>
                <th>Sun Set</th>
                <th>Raining Chance</th></tr>${next_14_days(
                  data.forecast.forecastday
                )}`;
  document.querySelector(".box3 tbody").innerHTML = `<tr>
                <th>Date Time</th>
                <th>Temperature</th>
            </tr>${AllTime(data.forecast.forecastday[0].hour)}`;
}

weather("Hyderabad");


//get city name

const form = document.getElementById("weatherForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const city = document.getElementById("city").value;
    weather(city);
    document.getElementById("city").value = "";
});
