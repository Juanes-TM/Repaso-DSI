import { Shipment } from "./Shipment.js";
import { EnvioEstandar } from "./envioEstandar.js";
import { EnvioUrgente } from "./envioUrgente.js";
import { EnvioInternacional } from "./envioInternacional.js";

const shipment = new Shipment(
  new EnvioEstandar()
);

console.log("=== ENVIO ESTANDAR ===");
console.log(
  shipment.calcularPrecio(10)
);

shipment.setEstrategia(
  new EnvioUrgente()
);

console.log("\n=== ENVIO URGENTE ===");
console.log(
  shipment.calcularPrecio(10, 20)
);

shipment.setEstrategia(
  new EnvioInternacional()
);

console.log("\n=== ENVIO INTERNACIONAL ===");
console.log(
  shipment.calcularPrecio(10, 20, 1.25)
);