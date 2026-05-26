export abstract class Training {
  constructor(protected personaje: string) {}

  training(): void {
    this.calentar();
    this.entrenamiendoPrincipal();
    this.descanso();
    if(this.shouldDoSpecialExercise()) this.ejercicioEspecial();
    this.evaluar();
  }

  calentar(): void {
    console.log(`${this.personaje} calentando`);
  }

  descanso(): void {
    console.log(`${this.personaje} descansando`);
  }

  evaluar(): void {
    console.log(`Evaluando los resultados de ${this.personaje}`);
  }

  abstract entrenamiendoPrincipal(): void;
  abstract ejercicioEspecial(): void;

  shouldDoSpecialExercise(): boolean { return true; }
}