import { IEnvioStrategy } from "./interfaces.js";

export class Shipment {
  constructor(private estrategia: IEnvioStrategy) {}

  setEstrategia(est: IEnvioStrategy): void {
    this.estrategia = est;
  }

  calcularPrecio(peso: number, distancia?: number, tasaAduanera?: number): number {
    return this.estrategia.envio(peso, distancia, tasaAduanera);
  }
}