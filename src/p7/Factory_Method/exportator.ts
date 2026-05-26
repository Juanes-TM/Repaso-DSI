import { Factory } from "./factory.js";

export class Exportator {
  export(factory: Factory, content: string) {
    if (content.trim().length === 0) throw new Error ("No se paso nada");
    return factory.exportate(content);
  }
}