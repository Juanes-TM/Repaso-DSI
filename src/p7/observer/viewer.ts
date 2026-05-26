import { Observer } from "./interfaces.js";
import { Observable } from "./interfaces.js";
import { Partido } from "./partido.js";

export class FanObserver implements Observer {
  constructor(private nombre: string) {}

  update(observable: Observable): void {
    if (observable instanceof Partido)
      console.log( `${this.nombre} recibió una notificación del partido`);
  }
}