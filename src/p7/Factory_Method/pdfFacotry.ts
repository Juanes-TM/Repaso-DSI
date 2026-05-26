import { Factory } from "./factory.js";
import { IExportator } from "./interface.js";
import { PDFExportator } from "./PDF.js";

export class PDFFactory extends Factory {
  factoryMethod(): IExportator {
    return new PDFExportator();
  }
}