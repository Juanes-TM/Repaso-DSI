import { PowerClass } from "../powerClass/powerClass.js";
import { IBasicElement } from "../interfaces.js";
import { Afiliation } from "../types.js";

export abstract class BasicElement implements IBasicElement {
  constructor(
    public readonly name: string,
    public readonly afiliation: Afiliation,
    public readonly rank: PowerClass,
    public readonly year: number,
    public readonly planet?: string
  ) {}
}