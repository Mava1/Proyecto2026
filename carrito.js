// Recupera el carrito guardado o crea uno vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Selecciona todos los botones "Agregar al carrito"
const botones = document.querySelectorAll(".agregar-carrito");

// Contador del carrito
const contador = document.getElementById("contador-carrito");

// Actualiza el número del carrito
function actualizarContador() {

    const carritoGuardado = JSON.parse(localStorage.getItem("carrito")) || [];

    let cantidadTotal = 0;

    carritoGuardado.forEach(producto => {
        cantidadTotal += producto.cantidad;
    });

    contador.textContent = cantidadTotal;

}

// Agregar productos al carrito
botones.forEach(boton => {

    boton.addEventListener("click", () => {

        const producto = {
            id: boton.dataset.id,
            nombre: boton.dataset.nombre,
            precio: Number(boton.dataset.precio),
            imagen: boton.dataset.imagen,
            cantidad: 1
        };

        // Buscar si el producto ya existe
        const existe = carrito.find(item => item.id === producto.id);

        if (existe) {
            existe.cantidad++;
        } else {
            carrito.push(producto);
        }

        // Guardar en localStorage
        localStorage.setItem("carrito", JSON.stringify(carrito));

        // Actualizar contador
        actualizarContador();

        console.log(carrito);

    });

});

// Mostrar el número al abrir la página
actualizarContador();
const botonVaciar = document.getElementById("vaciar-carrito");

botonVaciar.addEventListener("click", () => {

    localStorage.removeItem("carrito");

    carrito.length = 0;

    mostrarCarrito();

});