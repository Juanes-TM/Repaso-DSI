import { PowerClass } from "./powerClass.js";
import { HolocroneClass } from "../types.js";

export class HolocroneTier extends PowerClass {
  constructor(private rank: HolocroneClass) { super(rank);}
}