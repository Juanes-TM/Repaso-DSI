import { PowerClass } from "./powerClass/powerClass.js";
import { Afiliation } from "./types.js";

export interface GalacticRegistry<T> {
  add(item: T): void;
  remove(name: string): void;
  getAll(): T[];
  findByName(name: string): T[];
  findByAffiliation(affiliation: string): T[];
  findByClass(level: PowerClass): T[];
  findByYear(year: number): T[];
}

export interface SearchByOriginPlanet<T> {
  findByOriginPlanet(planet: string): T[];
}

export interface IBasicElement {
  name: string,
  afiliation: Afiliation,
  rank: PowerClass,
  year: number,
  planet?: string
}