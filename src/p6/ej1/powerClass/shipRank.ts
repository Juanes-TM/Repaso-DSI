import { PowerClass } from "./powerClass.js";
import { ShipClass } from "../types.js";

export class ShipRank extends PowerClass {
  constructor(private rank: ShipClass) { super(rank);}
}