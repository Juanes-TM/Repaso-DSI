export interface IEnvioStrategy {
  envio(peso: number, distancia?: number, tasaAduanera?: number): number;
}