import { Training } from "./Training.js";

export class ArcherTraining extends Training {
  constructor(personaje: string = "Arquero") { super(personaje);}

  entrenamiendoPrincipal(): void {
    console.log(`${this.personaje} haciendo su entrenamiento principal`)
  }

  ejercicioEspecial(): void {
    console.log(`${this.personaje} haciendo su ejercicio especial`);
  }
}