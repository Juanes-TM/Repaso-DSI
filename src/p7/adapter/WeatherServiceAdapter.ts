import { WeatherService } from "./WeatherService.js";
import { WeatherApi } from "./WeatherApi.js";

export class WeatherServiceAdapter implements WeatherService {
  constructor(private api: WeatherApi) {}
  getTemperature(city: string): number {
    return this.api.fetchWeatherData(city).tempCelsius;
  }
}