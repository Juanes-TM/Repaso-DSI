import { PowerClass } from "./powerClass.js";
import { JediClass } from "../types.js";

export class JediRank extends PowerClass {
  constructor(private rank: JediClass) { super(rank);}
}