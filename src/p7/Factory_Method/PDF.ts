import { IExportator } from "./interface.js";

export class PDFExportator implements IExportator {
  export(content: string): string {
    return `PDF: ${content}${this.getFileExtension()}`;
  }
  getFileExtension(): string {
    return ".pdf";
  }
}