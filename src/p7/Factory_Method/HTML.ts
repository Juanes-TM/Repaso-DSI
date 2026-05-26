import { IExportator } from "./interface.js";

export class HTMLExportator implements IExportator {
  export(content: string): string {
    return `HTML: ${content}${this.getFileExtension()}`;
  }
  getFileExtension(): string {
    return ".html";
  }
}