const pedirDato = typeof prompt !== "undefined" ? prompt : require("prompt-sync")({ sigint: true });

const USUARIO_CAJERO_CAFE = "caja_cafe_nick"; // 
const CLAVE_CAJERO_CAFE = "Espresso#2026";
const MAX_INTENTOS_CAJA = 3;
const PRECIO_AMERICANO = 4500;
const IMPUESTO_CONSUMO = 0.08;
const DESCUENTO_FRECUENTE = 0.10;

const calcularTotalConImpuesto = (precio, cantidad) => precio * cantidad * (1 + IMPUESTO_CONSUMO);
const calcularCambioCliente = (pago, total) => pago - total;
const calcularPrecioConDescuento = (valor) => valor - valor * DESCUENTO_FRECUENTE;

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
            console.log("Credenciales incorrectas. Intentos restantes: " + (MAX_INTENTOS_CAJA - intentos));
        } else {
            console.log("Caja bloqueada: se agotaron los intentos.");
        }
    }
    return acceso;
}

function ejecutarOperacionesCajaCafe() {
    let opcion;
    do {
        opcion = pedirDato("=== CAJA CAFETERÍA ===\n1. Cobrar café americano\n2. Precio cliente frecuente\n3. Salir\nOpción:") ?? "3";
        switch (opcion) {
            case "1": {
                const cantidad = Number(pedirDato("Cantidad:"));
                const total = calcularTotalConImpuesto(PRECIO_AMERICANO, cantidad);
                const pago = Number(pedirDato("Total con impuesto: $" + total + ". Pago recibido:"));
                console.log("Cambio: $" + calcularCambioCliente(pago, total));
                break;
            }
            case "2": {
                const valor = Number(pedirDato("Valor de la compra:"));
                console.log("Con 10% de descuento: $" + calcularPrecioConDescuento(valor));
                break;
            }
            case "3":
                console.log("Caja cerrada. ¡Buen turno!");
                break;
            default:
                console.log("Opción no válida. Elija de 1 a 3.");
        }
    } while (opcion !== "3");
}

function iniciarCajaCafe() {
    if (validarAccesoCajaCafe()) {
        ejecutarOperacionesCajaCafe();
    }
}

iniciarCajaCafe();
