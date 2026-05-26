import { Observable } from "./interfaces.js";
import { Observer } from "./interfaces.js";

type pair = [number, number];

export class Partido implements Observable {
  private marcador: pair = [0, 0];
  private amarillas: pair = [0, 0];
  private rojas: pair = [0, 0];
  private observers: Observer[] = [];
  private enPartido: boolean = false;
  constructor(private equipo1: string, private equipo2:string) {}

  onView(observer: Observer): void {
    if (this.observers.includes(observer)) 
      throw new Error('El usuario ya esta viendo el partido');
    else this.observers.push(observer);
  }

  notView(observer: Observer): void {
    const index = this.observers.indexOf(observer);
    if (index === -1) throw new Error('El usuario no esta viendo el partido');
    else this.observers.splice(index, 1);
  }

  notify(): void {
    this.observers.forEach((observer) => observer.update(this));
  }

  private reset(): void {
    this.marcador = [0, 0];
    this.amarillas = [0, 0];
    this.rojas = [0, 0];
    this.observers = [];
    this.enPartido = false;
  }

  inicioPartido(): void {
    if (this.enPartido) throw new Error("El partido no ya ha iniciado");
    console.log(`${this.equipo1} vs ${this.equipo2} ha empezado`);
    this.enPartido = true;
    this.notify();
  }

  finParido(): void {
    if (!this.enPartido) throw new Error("El partido no ha iniciado");
    console.log(`${this.equipo1} vs ${this.equipo2} ${this.marcador} ha terminado`);
    this.notify();
    this.estdisticas();
    this.reset();
  }

  descanso(): void {
    if (!this.enPartido) throw new Error("El partido no ha iniciado");
    this.enPartido = false;
    console.log(`${this.equipo1} vs ${this.equipo2} fin del primer tiempo, inicia el descanso`);
    this.notify();
    this.estdisticas();
  }

  inicioSegundoTiempo(): void {
    if (this.enPartido) throw new Error("El partido no ya ha iniciado");
    console.log(`${this.equipo1} vs ${this.equipo2} el segundo tiempo ha empezado`);
    this.enPartido = true;
    this.notify();
    this.estdisticas();
  }

  private estdisticas(): void {
    console.log("");
    console.log(`Marcador: ${this.marcador[0]} ${this.equipo1} vs ${this.equipo2} ${this.marcador[1]}`);
    console.log(`Amarillas: ${this.amarillas[0]} ${this.equipo1} vs ${this.equipo2} ${this.amarillas[1]}`);
    console.log(`Rojas: ${this.rojas[0]} ${this.equipo1} vs ${this.equipo2} ${this.rojas[1]}`);
    this.notify();
  }

  gol(equipo: string): void {
    if (equipo !== this.equipo1 && equipo !== this.equipo2) 
      throw new Error("El equipo no existe");
    else if (equipo === this.equipo1) {
      this.marcador[0] = this.marcador[0] + 1;
      console.log(`${this.equipo1} ha metido un gol`);
    }
    else {
      this.marcador[1] = this.marcador[1] + 1;
      console.log(`${this.equipo2} ha metido un gol`);
    }
    console.log(`Marcador: ${this.marcador[0]} ${this.equipo1} vs ${this.equipo2} ${this.marcador[1]}`);
    this.notify();
  }

  tarjetaAmarilla(equipo: string): void {
    if (equipo !== this.equipo1 && equipo !== this.equipo2) 
      throw new Error("El equipo no existe");
    else if (equipo === this.equipo1) {
      this.amarillas[0] = this.amarillas[0] + 1;
      console.log(`${this.equipo1} ha recibido una tarjeta amarilla`);
    }
    else {
      this.amarillas[1] = this.amarillas[1] + 1;
      console.log(`${this.equipo2} ha recibido una tarjeta amarilla`);
    }
    console.log(`Amarillas: ${this.amarillas[0]} ${this.equipo1} vs ${this.equipo2} ${this.amarillas[1]}`);
    this.notify();
  }

  tarjetaRoja(equipo: string): void {
    if (equipo !== this.equipo1 && equipo !== this.equipo2) 
      throw new Error("El equipo no existe");
    else if (equipo === this.equipo1) {
      this.amarillas[0] = this.amarillas[0] + 1;
      console.log(`${this.equipo1} ha recibido una tarjeta roja`);
    }
    else {
      this.amarillas[1] = this.amarillas[1] + 1;
      console.log(`${this.equipo2} ha recibido una tarjeta roja`);
    }
    console.log(`Rojas: ${this.rojas[0]} ${this.equipo1} vs ${this.equipo2} ${this.rojas[1]}`);
    this.notify();
  }

}