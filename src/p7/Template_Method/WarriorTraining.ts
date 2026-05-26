import { Training } from "./Training.js";

export class WarriorTraining extends Training {
  constructor(personaje: string = "Guerrero") { super(personaje);}

  entrenamiendoPrincipal(): void {
    console.log(`${this.personaje} haciendo su entrenamiento principal`);
  }

  ejercicioEspecial(): void {
    console.log(`${this.personaje} haciendo su ejercicio especial`);
  }
}