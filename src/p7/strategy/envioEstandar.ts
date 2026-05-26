import { IEnvioStrategy } from "./interfaces.js";

export class EnvioEstandar implements IEnvioStrategy {
  envio(peso: number, distancia?: number, tasaAduanera?: number): number {
    return peso * 1.5;
  }
}