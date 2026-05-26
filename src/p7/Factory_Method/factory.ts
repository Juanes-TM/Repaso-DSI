import { IExportator } from "./interface.js";

export abstract class Factory {
  abstract factoryMethod(): IExportator;
  exportate(content: string): string {
    const exportator = this.factoryMethod();
    return exportator.export(content);
  }
}