import { Exportator } from "./exportator.js";
import { HTMLFactory } from "./htmlFactory.js";
import { PDFFactory } from "./pdfFacotry.js";
import { WORDFactory } from "./wordFactory.js";

const exporter = new Exportator();

const html = exporter.export(
  new HTMLFactory(),
  "Hola mundo"
);

const pdf = exporter.export(
  new PDFFactory(),
  "Hola mundo"
);

const word = exporter.export(
  new WORDFactory(),
  "Hola mundo"
);

console.log(html);
console.log(pdf);
console.log(word);