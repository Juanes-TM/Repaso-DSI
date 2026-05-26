import { IEnvioStrategy } from "./interfaces.js";

export class EnvioUrgente implements IEnvioStrategy {
  envio(peso: number, distancia?: number, tasaAduanera?: number): number {
    if (distancia === undefined || distancia <= 0) throw new Error ("Se debe pasar la distancia");
    return (peso + distancia) * 1.5;
  }
} 