import { WeatherService } from "./WeatherService.js";
import { WeatherApi } from "./WeatherApi.js";
import { WeatherServiceAdapter } from "./WeatherServiceAdapter.js";

function clientCode(service: WeatherService, city: string) {

  console.log(
    `Temperature in ${city}: ${service.getTemperature(city)}°C`
  );
}

const api = new WeatherApi();

const adapter = new WeatherServiceAdapter(api);

clientCode(adapter, "Madrid");

clientCode(adapter, "Tokyo");

clientCode(adapter, "Paris");