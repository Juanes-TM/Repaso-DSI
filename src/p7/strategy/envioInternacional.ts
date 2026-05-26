import { IEnvioStrategy } from "./interfaces.js";

export class EnvioInternacional implements IEnvioStrategy {
  envio(peso: number, distancia?: number, tasaAduanera?: number): number {
    if (distancia === undefined || distancia <= 0 || tasaAduanera === undefined) 
      throw new Error ("Se debe pasar la distancia y la tasa aduanera");
    return ((peso + distancia) * 1.5) * tasaAduanera;
  }
}