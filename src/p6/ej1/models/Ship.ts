import { BasicElement } from "./basicElement.js";
import { ShipRank } from "../powerClass/shipRank.js";
import { Afiliation } from "../types.js";

export class Ship extends BasicElement {
  constructor(
    name: string,
    afiliation: Afiliation,
    rank: ShipRank,
    year: number,
  ) {
    super (name, afiliation, rank, year);
  }
}