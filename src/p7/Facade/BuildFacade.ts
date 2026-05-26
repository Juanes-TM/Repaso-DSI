import { oldApplication } from "./oldAplication.js";

export class BuildFacade {
  constructor(protected oldApp: oldApplication) {}
  
  buildProject(): void {
    this.runQualityChecks();
    this.oldApp.TypeScriptCompiler();
    this.oldApp.Bundler();
  }

  runQualityChecks(): void {
    this.oldApp.CodeFormatter();
    this.oldApp.Linter();
    this.oldApp.TestRunner();
  }
}