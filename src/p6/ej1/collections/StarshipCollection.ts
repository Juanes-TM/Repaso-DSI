import { Ship } from "../models/Ship.js";
import { PowerClass } from "../powerClass/powerClass.js";
import { BasicGalacticCollection } from "./BasicGalacticCollection.js";

export class StarshipCollection extends BasicGalacticCollection<Ship> {

  findByAffiliation(affiliation: string): Ship[] {
    return this.items.filter( item => item.afiliation === affiliation);
  }

  findByClass(level: PowerClass): Ship[] { 
    return this.items.filter( item => item.rank === level);
  }
}