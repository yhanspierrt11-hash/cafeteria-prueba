
 // =========================
 // CATALOGO Y CARRITO DEMO
 // =========================
const productos = [
    { id: 1, nombre: "Café Latte", precio: 12, descripcion: "Espresso con leche cremosa.", imagen: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=700&q=85" },
    { id: 2, nombre: "Capuchino", precio: 10, descripcion: "Café, leche y espuma suave.", imagen: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=85" },
    { id: 3, nombre: "Americano", precio: 8, descripcion: "Intenso, sencillo y aromático.", imagen: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=85" },
    { id: 4, nombre: "Brownie", precio: 9, descripcion: "Chocolate suave por dentro.", imagen: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85" },
    { id: 5, nombre: "Cold Brew", precio: 13, descripcion: "Café frío, refrescante y suave.", imagen: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85" },
    { id: 6, nombre: "Cheesecake", precio: 11, descripcion: "Una porción dulce para acompañar.", imagen: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=85" }
];

const carrito = [];
const costoDelivery = 3;

const menu = document.getElementById("productos-menu");
const listaCarrito = document.getElementById("lista-carrito");
const subtotalElemento = document.getElementById("subtotal");
const totalElemento = document.getElementById("total");
const contadorElemento = document.getElementById("contador-carrito");
const mensaje = document.getElementById("mensaje-pedido");

// Mostrar productos en el menu
function mostrarProductos() {
    menu.innerHTML = productos.map(producto => `
        <article class="menu-producto">
            <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy"
                 onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=85'">
            <div class="menu-producto-contenido">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <div class="menu-producto-pie">
                    <strong>S/ ${producto.precio.toFixed(2)}</strong>
                    <button type="button" onclick="agregarProducto(${producto.id})">Agregar +</button>
                </div>
            </div>
        </article>
    `).join("");
}

// Agregar producto o aumentar su cantidad
function agregarProducto(id) {
    const producto = productos.find(item => item.id === id);
    const existente = carrito.find(item => item.id === id);

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    actualizarCarrito();
    mensaje.textContent = `${producto.nombre} agregado al carrito.`;
}

// Cambiar cantidad
function cambiarCantidad(id, cambio) {
    const item = carrito.find(producto => producto.id === id);
    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
        eliminarProducto(id);
        return;
    }

    actualizarCarrito();
}

// Eliminar producto
function eliminarProducto(id) {
    const indice = carrito.findIndex(item => item.id === id);

    if (indice !== -1) {
        carrito.splice(indice, 1);
    }

    actualizarCarrito();
}

// Vaciar carrito
function vaciarCarrito() {
    carrito.length = 0;
    actualizarCarrito();
    mensaje.textContent = "El carrito está vacío.";
}

// Calcular suma de productos
function calcularSubtotal() {
    return carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
}

// Dibujar carrito y actualizar importes
function actualizarCarrito() {
    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p class="carrito-vacio">Todavía no has agregado productos.</p>';
    } else {
        listaCarrito.innerHTML = carrito.map(item => `
            <article class="item-carrito">
                <img src="${item.imagen}" alt="${item.nombre}"
                     onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=85'">
                <div>
                    <h3>${item.nombre}</h3>
                    <p>S/ ${item.precio.toFixed(2)} cada uno</p>
                    <div class="cantidad">
                        <button type="button" aria-label="Disminuir" onclick="cambiarCantidad(${item.id}, -1)">−</button>
                        <span>${item.cantidad}</span>
                        <button type="button" aria-label="Aumentar" onclick="cambiarCantidad(${item.id}, 1)">+</button>
                        <button type="button" aria-label="Eliminar" onclick="eliminarProducto(${item.id})">×</button>
                    </div>
                </div>
                <span class="item-subtotal">S/ ${(item.precio * item.cantidad).toFixed(2)}</span>
            </article>
        `).join("");
    }

    const subtotal = calcularSubtotal();
    const total = subtotal + (carrito.length > 0 ? costoDelivery : 0);
    const cantidadTotal = carrito.reduce((suma, item) => suma + item.cantidad, 0);

    subtotalElemento.textContent = `S/ ${subtotal.toFixed(2)}`;
    totalElemento.textContent = `S/ ${total.toFixed(2)}`;
    contadorElemento.textContent = cantidadTotal;

    document.getElementById("costo-delivery").textContent =
        `S/ ${(carrito.length > 0 ? costoDelivery : 0).toFixed(2)}`;
}

// Simular confirmación de pedido
function confirmarPedido() {
    if (carrito.length === 0) {
        mensaje.textContent = "Agrega al menos un producto antes de confirmar";
        document.getElementById("menu-pedidos").scrollIntoView({ behavior: "smooth" });
        return;
    }

    const nombre = document.getElementById("nombre").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    if (!nombre || !direccion || !telefono) {
        mensaje.textContent = "Completa nombre, dirección y teléfono para realizar el pedido";
        document.getElementById("datos-pedido").scrollIntoView({ behavior: "smooth" });
        return;
    }

    // Guardar el total antes de vaciar el carrito
    const totalPedido = totalElemento.textContent;

    // Vaciar el carrito
    vaciarCarrito();

    // Mostrar la confirmación al final
    mensaje.textContent = `¡Pedido realizado con éxito, ${nombre}! Total: ${totalPedido}. No se realizará ningún envío ni pago real`;
}

// Botones
document.getElementById("vaciar-carrito").addEventListener("click", vaciarCarrito);
document.getElementById("confirmar-pedido").addEventListener("click", confirmarPedido);

// Inicializar página
mostrarProductos();
actualizarCarrito();

