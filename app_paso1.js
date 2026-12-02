

const pedirDato = typeof prompt !== "undefined" ? prompt : require("prompt-sync")({ sigint: true });

const USUARIO_CAJERO_CAFE = "caja_cafe_nick"; 
const CLAVE_CAJERO_CAFE = "Espresso#2026";
const MAX_INTENTOS_CAJA = 3;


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

function iniciarCajaCafe() {
    if (validarAccesoCajaCafe()) {
        console.log("Menú de operaciones en construcción.");
    }
}

iniciarCajaCafe();
