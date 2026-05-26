import { Factory } from "./factory.js";
import { IExportator } from "./interface.js";
import { HTMLExportator } from "./HTML.js";

export class HTMLFactory extends Factory {
  factoryMethod(): IExportator {
    return new HTMLExportator();
  }
}