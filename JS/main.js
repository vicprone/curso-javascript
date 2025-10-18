// Creación de presupuesto
let presupuesto = parseFloat(prompt("Ingresá tu presupuesto:"));

if (isNaN(presupuesto) || presupuesto <= 0) {
  alert("Presupuesto inválido, se asigna 10000 por defecto.");
  presupuesto = 10000;
}

document.getElementById("presupuesto").textContent = presupuesto;

// Array para guardar los productos
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Acceso a los elementos del DOM
const nombreInput = document.getElementById("nombreProducto");
const precioInput = document.getElementById("precioProducto");
const btnAgregar = document.getElementById("btnAgregar");
const listaCarrito = document.getElementById("listaCarrito");
const totalElement = document.getElementById("total");

// Función para mostrar el carrito en pantalla
function mostrarCarrito() {
  listaCarrito.innerHTML = ""; 

  carrito.forEach((producto, index) => {
    const li = document.createElement("li");
    li.textContent = `${producto.nombre} - $${producto.precio}`;
    
    // Botón para eliminar un producto del carrito
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.addEventListener("click", () => eliminarProducto(index));

    li.appendChild(btnEliminar);
    listaCarrito.appendChild(li);
    });

    //Calcular el total
    const total = carrito.reduce((acc, p) => acc + p.precio, 0);
    totalElement.textContent = total;
}

  // Función para eliminar un producto del carrito
  function eliminarProducto(index) {
    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
  }

  // Evento para agregar producto
  btnAgregar.addEventListener("click", () => {
   const nombre = nombreInput.value;
   const precio = parseFloat(precioInput.value);

  // Validación básica
   if (nombre === "" || isNaN(precio)) {
    alert("Por favor, completá ambos campos correctamente");
    return;
  }

  // Aviso si se excede presupuesto
  let totalActual = carrito.reduce((acc, p) => acc + p.precio, 0);
  if (totalActual + precio > presupuesto) {
    let mensaje = "⚠️ Atención: este producto excede tu presupuesto. Podés agregarlo igualmente";
    alert(mensaje);
  }

  const nuevoProducto = { nombre, precio };
  carrito.push(nuevoProducto);

  // Guardar en localStorage
  localStorage.setItem("carrito", JSON.stringify(carrito));

  // Limpiar inputs
  nombreInput.value = "";
  precioInput.value = "";

  mostrarCarrito();
});

// Mostrar el carrito al cargar la página
mostrarCarrito();iu1