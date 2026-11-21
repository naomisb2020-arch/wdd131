const currentYearElement = document.querySelector("#currentyear");
const lastModifiedElement = document.querySelector("#lastmodified");

if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}

if (lastModifiedElement) {
  lastModifiedElement.textContent = document.lastModified;
}

const temperature = 10;
const windSpeed = 6;

function calculateWindChill(temp, speed) {
  return (13.12 + 0.6215 * temp - 11.37 * (speed ** 0.16) + 0.3965 * temp * (speed ** 0.16)).toFixed(1);
}

const windChillElement = document.querySelector("#windchill");

if (windChillElement) {
  if (temperature <= 10 && windSpeed > 4.8) {
    windChillElement.textContent = `${calculateWindChill(temperature, windSpeed)} °C`;
  } else {
    windChillElement.textContent = "N/A";
  }
}