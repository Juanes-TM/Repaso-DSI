/*
Implementa una función llamada getTemperature que reciba:

una latitud,
una longitud,
y un callback.

La función deberá:

realizar una petición al API Weatherstack;
obtener la temperatura actual;
devolverla mediante el callback.

Después, usa la función para mostrar por pantalla:
*/

import request from "request";

function getTemperature( lat: number, lon: number, callback: (temperature: number) => void ): void {

  const url =
    `http://api.weatherstack.com/current` +
    `?access_key=TU_API_KEY` +
    `&query=${lat},${lon}` +
    `&units=m`;

  request(url, (error, response) => {

    if (error) {
      console.log("Error de conexión");
      return;
    }

    const data = JSON.parse(response.body);

    callback(data.current.temperature);
  });
}

getTemperature(28.48, -16.31, (temperature) => {
  console.log(`La temperatura actual es ${temperature} grados`);
});