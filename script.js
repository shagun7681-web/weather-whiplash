


// -----------------------------
// GLOBAL DATA
// -----------------------------

let secondsRemaining = 35 * 60 + 24;

let rainValue = 2.4;
let humidityValue = 87;
let trackTemperature = 19.2;
let confidenceValue = 93.6;

let trendData = [
  20, 22, 24, 23, 27,
  29, 28, 32, 35, 37,
  41, 43, 46, 50, 49,
  54, 58, 61, 64, 66,
  70, 72, 76, 78, 81,
  83, 86, 89, 91, 94
];


// -----------------------------
// CHART
// -----------------------------

const chartContext =
  document
    .getElementById("conditionChart")
    .getContext("2d");


const conditionChart = new Chart(chartContext, {

  type: "line",

  data: {

    labels: trendData.map(
      (_, index) => index % 5 === 0
        ? `${9 + Math.floor(index / 5)}:${index % 2 ? "10" : "50"}`
        : ""
    ),

    datasets: [{

      data: trendData,

      borderColor: "#3298ff",

      backgroundColor:
        "rgba(50,152,255,0.08)",

      borderWidth: 2,

      pointRadius: 0,

      pointHoverRadius: 5,

      tension: 0.4,

      fill: true

    }]

  },


  options: {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

      legend: {
        display: false
      },

      tooltip: {
        mode: "index",
        intersect: false
      }

    },


    scales: {

      x: {

        grid: {
          display: false
        },

        ticks: {
          color: "#69747c",
          font: {
            size: 9
          }
        }

      },


      y: {

        min: 0,

        max: 100,

        ticks: {
          display: false
        },

        grid: {
          color: "rgba(255,255,255,.06)"
        }

      }

    }

  }

});


// -----------------------------
// LIVE DATA SIMULATION
// -----------------------------

function updateTrackData() {

  rainValue +=
    (Math.random() * 0.3) - 0.05;

  humidityValue +=
    Math.random() > 0.65 ? 1 : 0;

  trackTemperature -=
    Math.random() * 0.02;

  confidenceValue +=
    Math.random() * 0.08;


  rainValue =
    Math.min(
      Math.max(rainValue, 1.8),
      4.8
    );


  humidityValue =
    Math.min(humidityValue, 96);


  confidenceValue =
    Math.min(confidenceValue, 98.9);


  trackTemperature =
    Math.max(trackTemperature, 17.8);


  document.getElementById("rain").textContent =
    rainValue.toFixed(1);


  document.getElementById("humidity").textContent =
    Math.round(humidityValue) + "%";


  document.getElementById("trackTemp").textContent =
    trackTemperature.toFixed(1) + "°C";


  document.getElementById("airTemp").textContent =
    (trackTemperature - 1.2).toFixed(1) + "°C";


  document.getElementById("dewPoint").textContent =
    (trackTemperature - 3).toFixed(1) + "°C";


  document.getElementById("confidence").textContent =
    confidenceValue.toFixed(1) + "%";


  // Add new trend value

  let newValue =
    trendData[trendData.length - 1] +
    Math.random() * 2;

  newValue =
    Math.min(newValue, 99);


  trendData.push(newValue);


  if (trendData.length > 30) {
    trendData.shift();
  }


  conditionChart.data.datasets[0].data =
    trendData;

  conditionChart.update("none");


  // Update clock shown on track

  const now = new Date();

  const currentTime =
    now.toLocaleTimeString(
      [],
      {
        hour: "2-digit",
        minute: "2-digit"
      }
    );


  document.getElementById("frameTime")
    .textContent = currentTime;


  document.getElementById("alertTime")
    .textContent = currentTime;


  // Update rain text

  if (rainValue < 2) {

    document.getElementById("rainText")
      .textContent = "Light Rain";

  }

  else if (rainValue < 4) {

    document.getElementById("rainText")
      .textContent = "Moderate Rain";

  }

  else {

    document.getElementById("rainText")
      .textContent = "Heavy Rain";

  }

}


// Run every 3 seconds

setInterval(
  updateTrackData,
  3000
);


// -----------------------------
// CLOCK
// -----------------------------

function updateClock() {

  const now = new Date();

  document.getElementById("clock")
    .textContent =
      now.toLocaleTimeString(
        [],
        {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        }
      );


  secondsRemaining--;

  if (secondsRemaining < 0) {
    secondsRemaining = 0;
  }


  const hours =
    Math.floor(
      secondsRemaining / 3600
    );


  const minutes =
    Math.floor(
      (secondsRemaining % 3600) / 60
    );


  const seconds =
    secondsRemaining % 60;


  document.getElementById("countdown")
    .textContent =
      String(hours).padStart(2, "0")
      + ":" +
      String(minutes).padStart(2, "0")
      + ":" +
      String(seconds).padStart(2, "0");

}


setInterval(
  updateClock,
  1000
);

updateClock();


// -----------------------------
// NAVIGATION
// -----------------------------

function showSection(section) {

  document.querySelectorAll(".nav")
    .forEach(
      item => item.classList.remove("active")
    );


  event.currentTarget
    .classList.add("active");


  if (section === "dashboard") {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    return;
  }


  if (section === "live") {

    document.querySelector(".feed")
      .scrollIntoView({
        behavior: "smooth"
      });

    return;
  }


  if (section === "history") {

    document.querySelector(".detections")
      .scrollIntoView({
        behavior: "smooth"
      });

    return;
  }


  if (section === "analytics") {

    document.querySelector(".trend")
      .scrollIntoView({
        behavior: "smooth"
      });

    return;
  }


  if (section === "alerts") {

    document.querySelector(".alert")
      .scrollIntoView({
        behavior: "smooth"
      });

    return;
  }

}


// -----------------------------
// TIRE ADVISOR
// -----------------------------

function openTireAdvisor() {

  document
    .getElementById("tireModal")
    .classList.add("show");

}


function closeModal() {

  document
    .getElementById("tireModal")
    .classList.remove("show");

}


// Close modal by clicking outside

document
  .getElementById("tireModal")
  .addEventListener(
    "click",
    function(event) {

      if (
        event.target ===
        document.getElementById("tireModal")
      ) {

        closeModal();

      }

    }
  );


// -----------------------------
// SETTINGS
// -----------------------------

function openSettings() {

  alert(
    "Weather Whiplash Settings\n\n" +
    "✓ AI Detection: ON\n" +
    "✓ Live Camera: ON\n" +
    "✓ Rain Alerts: ON\n" +
    "✓ Tire Advisor: ON"
  );

}


// -----------------------------
// EXPORT REPORT
// -----------------------------

function exportReport() {

  const report = {

    application:
      "Weather Whiplash",

    generated:
      new Date().toISOString(),

    circuit:
      document.getElementById("trackSelect")
        .value,

    currentCondition:
      document.getElementById("condition")
        .textContent,

    confidence:
      document.getElementById("confidence")
        .textContent,

    trackTemperature:
      document.getElementById("trackTemp")
        .textContent,

    humidity:
      document.getElementById("humidity")
        .textContent,

    rainIntensity:
      document.getElementById("rain")
        .textContent + " mm/h",

    recommendation:
      "Consider tire change soon",

    aiInsight:
      "Track condition has deteriorated 2 levels in the last 15 minutes."

  };


  const file =
    new Blob(
      [
        JSON.stringify(
          report,
          null,
          2
        )
      ],
      {
        type: "application/json"
      }
    );


  const url =
    URL.createObjectURL(file);


  const link =
    document.createElement("a");


  link.href = url;

  link.download =
    "weather-whiplash-report.json";


  link.click();


  URL.revokeObjectURL(url);

}


// -----------------------------
// TRACK CHANGE
// -----------------------------

document
  .getElementById("trackSelect")
  .addEventListener(
    "change",
    function() {

      alert(
        "Track changed to:\n" +
        this.value
      );

    }
  );


// -----------------------------
// KEYBOARD ESCAPE
// -----------------------------

document.addEventListener(
  "keydown",
  function(event) {

    if (event.key === "Escape") {
      closeModal();
    }

  }
);