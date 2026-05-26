import { BasicElement } from "./basicElement.js";
import { JediRank } from "../powerClass/jediRank.js";
import { Afiliation } from "../types.js";

export class Jedi extends BasicElement {
  constructor(
    name: string,
    afiliation: Afiliation,
    rank: JediRank,
    year: number,
    planet: string
  ) {
    super (name, afiliation, rank, year, planet);
  }
}