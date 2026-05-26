import { Training } from "./Training.js";

export class MageTraining extends Training {
  constructor(personaje: string = "Mago") { super(personaje);}

  entrenamiendoPrincipal(): void {
    console.log(`${this.personaje} haciendo su entrenamiento principal`);
  }

  ejercicioEspecial(): void {
    console.log(`${this.personaje} haciendo su ejercicio especial`);
  }
  shouldDoSpecialExercise(): boolean { return false; }
}