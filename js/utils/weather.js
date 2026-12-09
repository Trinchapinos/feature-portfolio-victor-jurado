export default async function getWeather() {
  async function exito(position) {
    try {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const url = `https://api.weatherapi.com/v1/current.json?key=a34c3b962549424e84d184804260212&q=${lat},${lon}&lang=es`;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("No se ha podido obtener los datos meteorológicos");
      }
      const data = await response.json();
      console.log(data);

      const cajaWidget = document.getElementById("weather-widget");
      if (!cajaWidget) {
        return;
      }

      const icon = data.current.condition.icon;
      const ciudad = data.location.name;
      const temperatura = Math.round(data.current.temp_c);
      cajaWidget.innerHTML = `
    <img class="weather-icon" src="https:${icon}" alt="Icono que muestra el tiempo que hace actualmente en la ubicación señalada">
    <span class="weather-temp">${temperatura}°C</span>
    <span class="weather-city">${ciudad}</span>
    
    `;
    } catch (error) {
      console.log("Error al cargar el clima:", error);
    }
  }

  function sinExito() {
    console.log("No se puede obtener la ubicación del usuario");
  }
  navigator.geolocation.getCurrentPosition(exito, sinExito);
}
