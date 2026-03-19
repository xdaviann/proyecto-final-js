
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const contenedorProductos = document.getElementById("contenedor-productos");
const listaCarrito = document.getElementById("lista-carrito");
const precioTotal = document.getElementById("precio-total");
const btnComprar = document.getElementById("btn-comprar");

// seinicializa la tienda con estas dos funciones
obtenerProductos();
actualizarCarrito();

// fetch para traerse los productos de la api fakestore
function obtenerProductos() {
    fetch('https://fakestoreapi.com/products?limit=6')
        .then(respuesta => respuesta.json())
        .then(datos => {
            renderizarProductos(datos);
        })
        .catch(error => {

            Swal.fire({
                icon: 'error',
                title: 'Error de conexión',
                text: 'No se pudieron cargar los productos de la tienda.'
            });
        });
}

// funcion para tenderizar cards de los productos en el dom
function renderizarProductos(productos) {
    contenedorProductos.innerHTML = "";

    productos.forEach(producto => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta-producto";


        tarjeta.innerHTML = `
            <img src="${producto.image}" alt="${producto.title}">
            <h3>${producto.title}</h3>
            <p><strong>$${producto.price}</strong></p>
            <button onclick="agregarAlCarrito(${producto.id}, '${producto.title.replace(/'/g, "")}', ${producto.price})">
                Agregar al carrito
            </button>
        `;

        contenedorProductos.appendChild(tarjeta);
    });
}

// funcion q agrega productos al carrito (local stroage)
function agregarAlCarrito(id, nombre, precio) {
    carrito.push({ id: id, nombre: nombre, precio: precio });

    guardarYActualizar();

    Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'Producto agregado',
        showConfirmButton: false,
        timer: 1000
    });
}

function eliminarDelCarrito(indice) {
    carrito.splice(indice, 1);
    guardarYActualizar();
}

function actualizarCarrito() {
    listaCarrito.innerHTML = "";
    let total = 0;

    carrito.forEach((item, indice) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${item.nombre} - $${item.precio} 
            <button class="btn-eliminar" onclick="eliminarDelCarrito(${indice})">X</button>
        `;
        listaCarrito.appendChild(li);

        total += item.precio;
    });

    precioTotal.innerText = total.toFixed(2);
}


function guardarYActualizar() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarCarrito();
}


btnComprar.addEventListener("click", () => {
    if (carrito.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Carrito vacío',
            text: 'Debes agregar productos antes de comprar.'
        });
    } else {
        Swal.fire({
            title: '¿Confirmar compra?',
            text: `El total a pagar es $${precioTotal.innerText}`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, comprar',
            cancelButtonText: 'Cancelar'
        }).then((resultado) => {
            if (resultado.isConfirmed) {
                carrito = [];
                guardarYActualizar();

                Swal.fire(
                    '¡Compra exitosa!',
                    'Gracias por tu compra. Te enviaremos el pedido pronto.',
                    'success'
                );
            }
        });
    }
});