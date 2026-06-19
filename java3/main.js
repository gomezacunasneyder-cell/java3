function realizarOperacion(num1, num2, operacionCallback) {
    console.log(`Operación con: ${num1} y ${num2}`);
    operacionCallback(num1, num2);
}

function sumar(a, b) {
    console.log(`Resultado Suma: ${a + b}`);
}

function restar(a, b) {
    console.log(`Resultado Resta: ${a - b}`);
}

function multiplicar(a, b) {
    console.log(`Resultado Multiplicación: ${a * b}`);
}

realizarOperacion(10, 5, sumar);
realizarOperacion(10, 5, restar);
realizarOperacion(10, 5, multiplicar);
function tareaNoBloqueante(callback) {
    console.log("Iniciando tarea no bloqueante...");


    setTimeout(function() {
        console.log("Tarea completada.");
        callback();
    }, 2000);
}


console.log("Inicio del programa.");


tareaNoBloqueante(function() {
    console.log("Continuando después de la tarea.");
});


console.log("Fin del programa.");
function solicitarJSON(callback) {
    setTimeout(callback, 3000);
}

function reproducirAudio(callback) {
    setTimeout(callback, 1000);
}

function leerSensor(callback) {
    setTimeout(callback, 500);
}

console.log("--- Iniciando procesos asíncronos ---");
solicitarJSON(() => console.log("Archivo JSON recibido."));
reproducirAudio(() => console.log("Audio finalizado."));
leerSensor(() => console.log("Datos del sensor listos."));
function simularDescarga(nombreArchivo, callback) {
    console.log(`Iniciando la descarga de: ${nombreArchivo}...`);

    setTimeout(function() {
        console.log(`La descarga de ${nombreArchivo} ha terminado.`);
        callback();
    }, 4000);
}

simularDescarga("manual.pdf", () => {
    console.log("Archivo listo para abrir.");
});
obtenerUsuario()
    .then(usuario => obtenerPedidos(usuario))
    .then(pedidos => obtenerFactura(pedidos))
    .then(factura => enviarCorreo(factura))
    .then(() => console.log("Proceso finalizado"))
    .catch(error => console.error("Ocurrió un error en el proceso:", error));
