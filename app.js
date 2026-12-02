const pedirDato =
  typeof prompt !== "undefined"
    ? prompt
    : require("prompt-sync")({ sigint: true });

const USUARIO_CAJERO_CAFE = "caja_cafe_loco"; // cambia "juan" por tu nombre
const CLAVE_CAJERO_CAFE = "Espresso#20";
const MAX_INTENTOS_CAJA = 3;
const PRECIO_AMERICANO = 4500;
const PRECIO_CAPUCHINO = 7000;
const IMPUESTO_CONSUMO = 0.08;
const DESCUENTO_FRECUENTE = 0.1;

let totalVendidoTurno = 0;

const calcularTotalConImpuesto = (precio, cantidad) =>
  precio * cantidad * (1 + IMPUESTO_CONSUMO);
const calcularCambioCliente = (pago, total) => pago - total;
const calcularPrecioConDescuento = (valor) =>
  valor - valor * DESCUENTO_FRECUENTE;

// (acierta o agota los intentos)
function validarAccesoCajaCafe() {
  let intentos = 0;
  let acceso = false;
  while (intentos < MAX_INTENTOS_CAJA && !acceso) {
    const usuario = pedirDato("Usuario de caja:");
    const clave = pedirDato("Contraseña:");
    intentos++;
    if (usuario === USUARIO_CAJERO_CAFE && clave === CLAVE_CAJERO_CAFE) {
      acceso = true;
      console.log("Acceso concedido. Caja abierta.");
    } else if (intentos < MAX_INTENTOS_CAJA) {
      console.log(
        "Credenciales incorrectas. Intentos restantes: " +
          (MAX_INTENTOS_CAJA - intentos),
      );
    } else {
      console.log("Caja bloqueada: se agotaron los intentos.");
    }
  }
  return acceso;
}

function ejecutarOperacionesCajaCafe() {
  let opcion;
  do {
    opcion =
      pedirDato(
        "=== CAJA CAFETERÍA ===\n1. Registrar venta\n2. Precio cliente frecuente\n3. Total del turno\n4. Salir\nOpción:",
      ) ?? "4";
    switch (opcion) {
      case "1": {
        const producto = pedirDato("1 = Americano, 2 = Capuchino:");
        const cantidad = Number(pedirDato("Cantidad:"));
        if ((producto !== "1" && producto !== "2") || !(cantidad > 0)) {
          console.log(
            "Datos inválidos: elija producto 1 o 2 y una cantidad mayor a 0.",
          );
          break;
        }
        const total = calcularTotalConImpuesto(
          producto === "1" ? PRECIO_AMERICANO : PRECIO_CAPUCHINO,
          cantidad,
        );
        const pago = Number(
          pedirDato("Total con impuesto: $" + total + ". Pago recibido:"),
        );
        if (!(pago >= total)) {
          console.log("Pago insuficiente. Venta cancelada.");
          break;
        }
        totalVendidoTurno += total;
        console.log(
          "Venta registrada. Cambio: $" + calcularCambioCliente(pago, total),
        );
        break;
      }
      case "2": {
        const valor = Number(pedirDato("Valor de la compra:"));
        console.log(
          valor > 0
            ? "Con 10% de descuento: $" + calcularPrecioConDescuento(valor)
            : "Valor inválido.",
        );
        break;
      }
      case "3":
        console.log("Total vendido en el turno: $" + totalVendidoTurno);
        break;
      case "4":
        console.log("Caja cerrada. ¡Buen turno!");
        break;
      default:
        console.log("Opción no válida. Elija de 1 a 4.");
    }
  } while (opcion !== "4");
}

function iniciarCajaCafe() {
  if (validarAccesoCajaCafe()) {
    ejecutarOperacionesCajaCafe();
  }
}

iniciarCajaCafe();
