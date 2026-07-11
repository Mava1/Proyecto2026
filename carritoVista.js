// Recuperar el carrito desde localStorage
const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Contenedor donde se mostrarán los productos
const listaCarrito = document.getElementById("lista-carrito");

// Total
const total = document.getElementById("total");

// Función para mostrar el carrito
function mostrarCarrito() {

    // Limpiar el contenido
    listaCarrito.innerHTML = "";

    let totalCompra = 0;

    carrito.forEach(producto => {

        const subtotal = producto.precio * producto.cantidad;

        totalCompra += subtotal;

        listaCarrito.innerHTML += `
            <div class="producto-carrito">

                <img src="${producto.imagen}" width="100">

                <h3>${producto.nombre}</h3>

                <p>Precio: $${producto.precio}</p>

                <div class="controles">

                     <button onclick="disminuirCantidad('${producto.id}')">➖</button>

                     <span>${producto.cantidad}</span>

                    <button onclick="aumentarCantidad('${producto.id}')">➕</button>

                </div>

                <button class="eliminar"
                    onclick="eliminarProducto('${producto.id}')">

                    🗑️ Eliminar

                </button>

                <p>Subtotal: $${subtotal}</p>

                <hr>

            </div>
        `;

    });

    total.textContent = `Total: $${totalCompra}`;

}

// Mostrar al cargar la página
mostrarCarrito();

// Aumentar cantidad
function aumentarCantidad(id){

    const producto = carrito.find(p => p.id === id);

    producto.cantidad++;

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();

}

// Disminuir cantidad
function disminuirCantidad(id){

    const producto = carrito.find(p => p.id === id);

    if(producto.cantidad > 1){

        producto.cantidad--;

    }else{

        eliminarProducto(id);

        return;

    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();

}

// Eliminar producto
function eliminarProducto(id){

    const indice = carrito.findIndex(p => p.id === id);

    carrito.splice(indice,1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();

}

const botonVaciar = document.getElementById("vaciar-carrito");

botonVaciar.addEventListener("click", () => {

    localStorage.removeItem("carrito");

    carrito.length = 0;

    mostrarCarrito();

});
const botonFinalizar = document.getElementById("finalizar-compra");

botonFinalizar.addEventListener("click", () => {

    if (carrito.length === 0) {

        alert("El carrito está vacío.");

        return;

    }

    alert("✅ ¡Compra finalizada con éxito!\n\nGracias por elegir Mi Tienda.");

    localStorage.removeItem("carrito");

    carrito.length = 0;

    mostrarCarrito();

});
