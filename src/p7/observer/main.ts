import { FanObserver } from "./viewer.js";
import { Partido } from "./partido.js";

const partido = new Partido("Madrid", "Barça");

const fan1 = new FanObserver("Juan");

const fan2 = new FanObserver("Carlos");

partido.onView(fan1);

partido.onView(fan2);

partido.inicioPartido();

partido.gol("Madrid");

partido.finParido();