import { PowerClass } from "../powerClass/powerClass.js";
import { SearchByOriginPlanet } from "../interfaces.js";
import { BasicGalacticCollection } from "./BasicGalacticCollection.js";
import { Jedi } from "../models/Jedi.js";

export class JediMasterCollection extends BasicGalacticCollection<Jedi> implements SearchByOriginPlanet<Jedi> {

  findByAffiliation(affiliation: string): Jedi[] {
    return this.items.filter(item => item.afiliation === affiliation);
  }

  findByClass(level: PowerClass): Jedi[] {
    return this.items.filter(item => item.rank === level);
  }

  findByOriginPlanet(planet: string): Jedi[] {
    return this.items.filter(item => item.planet === planet);
  }
}