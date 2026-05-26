
export interface IExportator {
  export(content: string): string;
  getFileExtension(): string;
}