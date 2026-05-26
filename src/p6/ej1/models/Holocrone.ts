import { BasicElement } from "./basicElement.js";
import { HolocroneTier } from "../powerClass/holocroneTier.js";
import { Afiliation } from "../types.js";

export class Holocrone extends BasicElement {
  constructor(
    name: string,
    afiliation: Afiliation,
    rank: HolocroneTier,
    year: number,
    planet: string
  ) {
    super (name, afiliation, rank, year, planet);
  }
}