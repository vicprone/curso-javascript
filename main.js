// ---------------------------
// Constantes, variables y arrays
// ---------------------------
const compra_minima = 150; // Umbral para aplicar descuento
const porcentaje_descuento = 0.10; // 10% de descuento

let carrito = []; // array para almacenar los productos { nombre, precio }

// ---------------------------
// Funciones: entradas, procesamiento y salida
// ---------------------------


// 1) Entrada de datos: 
function obtenerProducto() {
const nombre = prompt("Ingresá el nombre del producto:");
if (nombre === null) { 
console.log("El usuario canceló el alta de producto");
return null;
}


// Pedimos el precio y validamos que sea un número
const precioRaw = prompt("Ingresá el precio del producto:");
if (precioRaw === null) {
console.log("El usuario canceló el ingreso de precio");
return null;
}


const precio = Number(precioRaw.replace(',', '.'));
if (isNaN(precio) || precio < 1) {
alert("Precio inválido. Ingresá un número mayor a 0");
console.log("Precio inválido ingresado: ", precioRaw);
return null;
}


return { nombre: nombre.trim(), precio };
}


// 2) Procesamiento: agrega el producto al carrito
function agregarProducto(producto) {
if (!producto) return;
carrito.push(producto);
console.log(`Producto agregado -> ${producto.nombre} - $${producto.precio}`);
}


// 3) Procesamiento: calcula el total con un bucle for
function calcularTotal() {
let total = 0;
for (let i = 0; i < carrito.length; i++) {
total += carrito[i].precio;
}
return total;
}


// 4) Procesamiento: aplica descuento si corresponde
function aplicarDescuento(total) {
if (total > compra_minima) {
const descuento = total * porcentaje_descuento;
const totalConDescuento = total - descuento;
return { aplicado: true, descuento, totalConDescuento };
}
return { aplicado: false, descuento: 0, totalConDescuento: total };
}


// 5) Salida: muestra el carrito en consola usando for...of
function mostrarCarritoEnConsola() {
console.log("--- Carrito de compras ---");
if (carrito.length === 0) {
console.log("El carrito está vacío.");
return;
}
for (const item of carrito) {
console.log(item.nombre + " - $" + item.precio);
}
}


// 6) Salida: muestra resumen final al usuario (alert) y en consola
function mostrarResumenFinal() {
const total = calcularTotal();
const resultadoDescuento = aplicarDescuento(total);

let mensaje = "Resumen de tu compra:\n";
mensaje += "Cantidad de productos: " + carrito.length + "\n";
mensaje += "Total antes de descuento: $" + total.toFixed(2) + "\n";


if (resultadoDescuento.aplicado) {
mensaje += "Se aplicó descuento: $" + resultadoDescuento.descuento.toFixed(2) + "\n";
mensaje += "Total a pagar (con descuento): $" + resultadoDescuento.totalConDescuento.toFixed(2) + "\n";
} else {
mensaje += "No corresponde descuento. Total a pagar: $" + total.toFixed(2) + "\n";
}


// Mostrar en consola y con alert
mostrarCarritoEnConsola();
console.log("Total final: $" + resultadoDescuento.totalConDescuento.toFixed(2));
alert(mensaje);
}


// ---------------------------
// Función principal que invoca las otras funciones
// ---------------------------
function iniciarSimulador() {
alert("Bienvenido al Simulador de Carrito de Compras");


// Uso de confirm() para preguntar si quiere agregar productos
let quiereComprar = confirm("¿Querés agregar productos al carrito?");


while (quiereComprar) {
// Obtenemos el producto (entrada)
const producto = obtenerProducto();


// Procesamos la entrada
if (producto) {
agregarProducto(producto);
}


// Preguntamos si sigue comprando 
quiereComprar = confirm("¿Querés agregar otro producto al carrito?");
}


// Mostrar resultados (salida)
mostrarResumenFinal();


console.log("Simulador finalizado.");
}


// ---------------------------
// Llamada a la función principal (invocar)
// ---------------------------
iniciarSimulador();


