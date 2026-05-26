import { IExportator } from "./interface.js";

export class WORDExportator implements IExportator {
  export(content: string): string {
    return `WORD: ${content}${this.getFileExtension()}`;
  }
  getFileExtension(): string {
    return ".docx";
  }
}