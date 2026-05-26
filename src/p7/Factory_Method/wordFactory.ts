import { Factory } from "./factory.js";
import { IExportator } from "./interface.js";
import { WORDExportator } from "./WORD.js";

export class WORDFactory extends Factory {
  factoryMethod(): IExportator {
    return new WORDExportator();
  }
}