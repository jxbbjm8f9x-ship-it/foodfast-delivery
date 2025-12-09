// --- MENÚ COMPLETO CON IMÁGENES VISIBLES ---
const menu = [
    { id: 1, nombre: 'Pizza Margherita', descripcion:  'Salsa de tomate, mozzarella y albahaca', precio: 120, imagen:'https://www.laespanolaaceites.com/wp-content/uploads/2019/06/pizza-con-chorizo-jamon-y-queso-1080x671.jpg'},
    { id: 2, nombre: 'Hamburguesa Clásica', descripcion: 'Carne, queso, lechuga y tomate', precio: 100, imagen: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80' },
    { id: 3, nombre: 'Ensalada César', descripcion: 'Lechuga, pollo, crutones y aderezo', precio: 80, imagen: 'https://www.goodnes.com/sites/g/files/jgfbjl321/files/srh_recipes/755f697272cbcdc6e5df2adb44b1b705.jpg' },
    { id: 4, nombre: 'Tacos de Asada', descripcion: 'Carne asada con cebolla y cilantro', precio: 90, imagen: 'https://cookingformysoul.com/wp-content/uploads/2024/04/feat-carne-asada-tacos-min.jpg' },
    { id: 5, nombre: 'Sushi Roll', descripcion: 'Salmón, aguacate y arroz japonés', precio: 150, imagen: 'https://cdn7.kiwilimon.com/recetaimagen/36349/1200x600/44971.jpg.webp' },
    { id: 6, nombre: 'Spaghetti Bolognese', descripcion: 'Pasta con salsa de carne', precio: 110, imagen: 'https://www.laespanolaaceites.com/wp-content/uploads/2019/05/espaguetis-a-la-bolonesa-1080x671.jpg' },
    { id: 7, nombre: 'Pollo Frito', descripcion: 'Crujiente y jugoso, con papas fritas', precio: 95, imagen: 'https://imag.bonviveur.com/pollo-frito-crujiente.jpg' },
    { id: 8, nombre: 'Helado de Vainilla', descripcion: 'Helado artesanal con topping de chocolate', precio: 60, imagen: 'https://gourmet.iprospect.cl/wp-content/uploads/2016/09/Helado_Vainilla-web.jpg' },
    { id: 9, nombre: 'Hot Dog Premium', descripcion: 'Pan artesanal, salchicha y toppings', precio: 75, imagen: 'https://frank-furters.com/wp-content/uploads/2024/05/gourmet-hot-dogs.jpg' },
    { id: 10, nombre: 'Wrap de Pollo', descripcion: 'Pollo a la parrilla con vegetales', precio: 85, imagen: 'https://d1uz88p17r663j.cloudfront.net/original/138cddeb4b710304483aac740378fbe5_Wrap-de-ensueno.jpg' },
    { id: 11, nombre: 'Brownie con Helado', descripcion: 'Postre caliente con helado cremoso', precio: 70, imagen: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=800&q=80' },
    { id: 12, nombre: 'Enchiladas Verdes', descripcion: 'Rellenas de pollo con salsa verde', precio: 95, imagen: 'https://editorialtelevisa.brightspotcdn.com/dims4/default/4a5dbdb/2147483647/strip/true/crop/996x560+2+0/resize/1440x810!/quality/90/?url=https%3A%2F%2Fk2-prod-editorial-televisa.s3.us-east-1.amazonaws.com%2Fbrightspot%2Fwp-content%2Fuploads%2F2019%2F05%2Fenchiladas-verdes.png' },
];

let carrito = [];

// Mostrar menú
function mostrarMenu() {
    const menuContainer = document.getElementById('menu-items');
    menu.forEach(item => {
        const card = document.createElement('div');
        card.className = 'col-md-3 mb-4';
        card.innerHTML = `
            <div class="card shadow-sm h-100">
                <img src="${item.imagen}" class="card-img-top" alt="${item.nombre}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${item.nombre}</h5>
                    <p class="card-text">${item.descripcion}</p>
                    <p class="fw-bold">$${item.precio}</p>
                    <button class="btn btn-primary mt-auto" onclick="agregarAlCarrito(${item.id}, this)">
                        <i class="fas fa-cart-plus"></i> Agregar
                    </button>
                </div>
            </div>
        `;
        menuContainer.appendChild(card);
    });
}

// Agregar al carrito
function agregarAlCarrito(id, btn) {
    const item = menu.find(p => p.id === id);
    carrito.push(item);
    actualizarCarrito('agregado');
    btn.innerHTML = '<i class="fas fa-check"></i> Agregado';
    setTimeout(() => { btn.innerHTML = '<i class="fas fa-cart-plus"></i> Agregar'; }, 800);
}

// Actualizar carrito
function actualizarCarrito(animacion = '') {
    const carritoList = document.getElementById('carrito-list');
    carritoList.innerHTML = '';
    if (carrito.length === 0) {
        carritoList.innerHTML = '<li class="list-group-item text-center">Tu carrito está vacío</li>';
        document.getElementById('total').innerText = 0;
        return;
    }
    let total = 0;
    carrito.forEach((item, index) => {
        total += item.precio;
        const li = document.createElement('li');
        li.className = 'list-group-item ' + animacion;
        li.innerHTML = `${item.nombre} - $${item.precio} 
            <button class="btn btn-sm btn-danger" onclick="eliminarDelCarrito(${index}, this)"><i class="fas fa-trash"></i></button>`;
        carritoList.appendChild(li);
    });
    document.getElementById('total').innerText = total;
}

// Eliminar producto del carrito
function eliminarDelCarrito(index, btn) {
    const li = btn.parentElement;
    li.classList.add('eliminado');
    setTimeout(() => {
        carrito.splice(index, 1);
        actualizarCarrito();
    }, 400);
}

// Confirmar pedido
document.getElementById('confirmarPedido').addEventListener('click', () => {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    alert('¡Pedido confirmado! Total: $' + carrito.reduce((sum, item) => sum + item.precio, 0));
    carrito = [];
    actualizarCarrito();
    iniciarEstadoPedido();
});

// Estado del pedido animado
function iniciarEstadoPedido() {
    const estados = ['En preparación', 'En camino', 'Entregado'];
    const colors = ['bg-info', 'bg-warning', 'bg-success'];
    let index = 0;
    const barra = document.getElementById('estado-bar');
    barra.style.width = '0%';
    barra.className = 'progress-bar progress-bar-striped progress-bar-animated';
    const interval = setInterval(() => {
        barra.innerText = estados[index];
        barra.className = 'progress-bar progress-bar-striped progress-bar-animated ' + colors[index];
        barra.style.width = `${((index + 1) / estados.length) * 100}%`;
        index++;
        if (index === estados.length) clearInterval(interval);
    }, 2000);
}

document.addEventListener('DOMContentLoaded', mostrarMenu);
