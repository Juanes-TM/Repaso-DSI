import { WarriorTraining } from "./WarriorTraining.js";
import { MageTraining } from "./MageTraining.js";
import { ArcherTraining } from "./ArcherTraining.js";

console.log("=== WARRIOR ===");

const warrior = new WarriorTraining();

warrior.training();

console.log("\n=== MAGE ===");

const mage = new MageTraining();

mage.training();

console.log("\n=== ARCHER ===");

const archer = new ArcherTraining();

archer.training();