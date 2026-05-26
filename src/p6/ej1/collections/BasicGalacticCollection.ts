import { BasicElement } from "../models/basicElement.js";
import { PowerClass } from "../powerClass/powerClass.js";
import { GalacticRegistry } from "../interfaces.js";

export abstract class BasicGalacticCollection<T extends BasicElement> implements GalacticRegistry<T>{
  protected items: T[] = [];

  add(item: T): void {
    let InCollection: T[] = this.findByName(item.name);
    if (InCollection.length > 0) throw new Error("El nombre ya existe");
    else this.items.push(item);
  }

  remove(name: string): void {
    let InCollection: T[] = this.findByName(name);
    if (InCollection.length === 0) throw new Error("No se encuentra el elemento");
    else this.items = this.items.filter(item => item.name !== name)
  }

  getAll(): T[] { return this.items}

  findByName(name: string): T[] {
    return this.items.filter( item => item.name === name);
  }

  abstract findByAffiliation(affiliation: string): T[];

  abstract findByClass(level: PowerClass): T[];

  findByYear(year: number): T[] {
    return this.items.filter( item => item.year === year);
  }
}