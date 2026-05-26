import { oldApplication } from "./oldAplication.js";
import { BuildFacade } from "./BuildFacade.js";

const app = new oldApplication();

const facade = new BuildFacade(app);

console.log("=== QUALITY CHECKS ===");
facade.runQualityChecks();

console.log("\n=== BUILD PROJECT ===");
facade.buildProject();