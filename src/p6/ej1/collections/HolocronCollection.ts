import { Holocrone } from "../models/Holocrone.js";
import { PowerClass } from "../powerClass/powerClass.js";
import { SearchByOriginPlanet } from "../interfaces.js";
import { BasicGalacticCollection } from "./BasicGalacticCollection.js";

export class HolocronCollection
  extends BasicGalacticCollection<Holocrone>
  implements SearchByOriginPlanet<Holocrone> {

  findByAffiliation(affiliation: string): Holocrone[] {
    return this.items.filter(item => item.afiliation === affiliation);
  }

  findByClass(level: PowerClass): Holocrone[] {
    return this.items.filter(item => item.rank === level);
  }

  findByOriginPlanet(planet: string): Holocrone[] {
    return this.items.filter( item => item.planet === planet);
  }
}