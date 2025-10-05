document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATOS DE LOS PRODUCTOS ---
    const productos = [        
        { id: 1, nombre: 'Huevos Napolitanos', precio: 17000, imagen: 'img/hnapo.jpg', 
            categoria: 'desayunos', descripcion: 'Huevos pochados sobre una base de tostada rústica, bañados en salsa napolitana casera y queso parmesano.', 
            ingredientes: 'Huevo, pan, salsa de tomate, queso parmesano, albahaca.' },
        { id: 2, nombre: 'Pizza de Pepperoni', precio: 28000, imagen: 'img/pizza.jpg', 
            categoria: 'platos-principales', descripcion: 'Pizza clásica con una generosa capa de pepperoni, queso mozzarella fresco y nuestra salsa secreta.', 
            ingredientes: 'Masa, salsa de tomate, queso mozzarella, pepperoni.' },
        { id: 3, nombre: 'Mojito Clásico', precio: 19000, imagen: 'img/mojito.jpg', 
            categoria: 'bebidas', descripcion: 'Refrescante cóctel cubano con ron, hierbabuena fresca, lima, azúcar y un toque de soda.', 
            ingredientes: 'Ron blanco, hierbabuena, lima, azúcar, soda.' },
        { id: 4, nombre: 'Tiramisú Italiano', precio: 18500, imagen: 'img/tiramisú.jpg', 
            categoria: 'postres', descripcion: 'Postre italiano clásico con capas de bizcocho empapado en café, crema de mascarpone y un toque de cacao.', 
            ingredientes: 'Queso mascarpone, café, huevos, azúcar, cacao.' },
        { id: 5, nombre: 'Pancakes con Frutos Rojos', precio: 23000, imagen: 'img/panceke.jpeg', 
            categoria: 'desayunos', descripcion: 'Torre de pancakes esponjosos acompañados de una mezcla de frutos rojos frescos y miel de maple.', 
            ingredientes: 'Harina, huevos, leche, fresas, arándanos, miel de maple.' },
        { id: 6, nombre: 'Ensalada César', precio: 25000, imagen: 'img/ensalada.jpg', 
            categoria: 'platos-principales', descripcion: 'Lechuga romana fresca, crutones al ajo, queso parmesano y pechuga de pollo a la parrilla con aderezo César.', 
            ingredientes: 'Lechuga, pollo, crutones, queso parmesano, aderezo César.' },      
        { id: 7, nombre: 'Jugo de Sandía', precio: 9000, imagen: 'img/jugo.jpg', 
            categoria: 'bebidas', descripcion: 'Jugo ultra refrescante hecho con sandía fresca, perfecto para calmar la sed en un día caluroso.', 
            ingredientes: 'Sandía, un toque de limón, hielo.' },
        { id: 8, nombre: 'Cheesecake de Fresa', precio: 17000, imagen: 'img/torta.jpeg', 
            categoria: 'postres', descripcion: 'Suave y cremoso pastel de queso sobre una base de galleta, cubierto con una deliciosa salsa de fresas.', 
            ingredientes: 'Queso crema, galleta, mantequilla, fresas, azúcar.' },
    ];

    // --- 2. VARIABLES Y ELEMENTOS DEL DOM ---
    const menuContainer = document.getElementById('menu-productos');
    const filtrosContainer = document.getElementById('filtros-menu');
    let carrito = JSON.parse(localStorage.getItem('carritoPyC')) || [];

    // --- 3. FUNCIONES PRINCIPALES ---

    const renderizarProductos = (productosAMostrar) => {
        if (!menuContainer) return;
        menuContainer.innerHTML = '';
        productosAMostrar.forEach(producto => {
            const card = document.createElement('div');
            card.className = 'col-lg-3 col-md-4 col-sm-6 mb-4';
            card.innerHTML = `
                <div class="card product-card h-100">
                    <div class="card-img-top-wrapper">
                        <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}" style="height: 200px; object-fit: cover;">
                        <div class="price-tag">$ ${producto.precio.toLocaleString('es-CO')}</div>
                        <div class="heart-icon"><i class="bi bi-heart"></i></div>
                        <div class="add-icon" data-id="${producto.id}"><i class="bi bi-plus-lg"></i></div>
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${producto.nombre}</h5>
                        <p class="card-text text-muted small">${producto.descripcion}</p>
                    </div>
                </div>
            `;
            menuContainer.appendChild(card);
        });
    };

    const renderizarCarrito = () => {
        const cartContainer = document.getElementById('cart-items-container');
        const cartEmptyMsg = document.getElementById('cart-empty-message');
        const cartFooter = document.getElementById('cart-footer');
        const cartSubtotalEl = document.getElementById('cart-subtotal');

        if (!cartContainer) return;

        cartContainer.innerHTML = '';
        if (carrito.length === 0) {
            cartEmptyMsg.style.display = 'block';
            cartFooter.style.display = 'none';
        } else {
            cartEmptyMsg.style.display = 'none';
            cartFooter.style.display = 'block';

            carrito.forEach((item, index) => { //Añadimos el 'index' para identificar cada item
                const itemDiv = document.createElement('div');
                itemDiv.className = 'd-flex align-items-center mb-3';
                itemDiv.innerHTML = `
                    <img src="${item.imagen}" class="img-fluid rounded me-3" style="width: 60px; height: 60px; object-fit: cover;">
                    <div class="flex-grow-1">
                        <h6 class="mb-0">${item.nombre}</h6>
                        <small class="text-muted">$ ${item.precio.toLocaleString('es-CO')}</small>
                        ${item.observaciones ? `<small class="d-block text-info fst-italic">Nota: ${item.observaciones}</small>` : ''}
                    </div>
                    <div class="d-flex align-items-center">
                        <button class="btn btn-sm btn-outline-secondary btn-update-quantity" data-index="${index}" data-action="decrease">-</button>
                        <span class="mx-2">${item.cantidad}</span>
                        <button class="btn btn-sm btn-outline-secondary btn-update-quantity" data-index="${index}" data-action="increase">+</button>
                    </div>
                    <button class="btn btn-sm text-danger ms-3 btn-remove-from-cart" data-index="${index}"><i class="bi bi-trash"></i></button>
                `;
                cartContainer.appendChild(itemDiv);
            });
        }

        const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
        cartSubtotalEl.textContent = `$ ${subtotal.toLocaleString('es-CO')}`;
        actualizarBotonPedidos();
    };

    const guardarCarrito = () => {
        localStorage.setItem('carritoPyC', JSON.stringify(carrito));
    };

    const agregarAlCarrito = (productoId, cantidad, observaciones) => {
        // Un producto es "existente" solo si el ID y las observaciones son idénticas.
        const productoExistente = carrito.find(item => item.id === productoId && item.observaciones === observaciones);
        if (productoExistente) {
            productoExistente.cantidad += cantidad;
        } else {
            const producto = productos.find(p => p.id === productoId);
            carrito.push({ ...producto, cantidad, observaciones });
        }
        guardarCarrito();
        renderizarCarrito();
        new bootstrap.Offcanvas(document.getElementById('shoppingCart')).show();
    };

    // --- LÓGICA DE ACTUALIZACIÓN DEL CARRITO ---
    const actualizarCarrito = (e) => {
        // Botón de actualizar cantidad
        if (e.target.closest('.btn-update-quantity')) {
            const index = parseInt(e.target.closest('.btn-update-quantity').dataset.index);
            const action = e.target.closest('.btn-update-quantity').dataset.action;
            const item = carrito[index];

            if (action === 'increase') {
                item.cantidad++;
            } else if (action === 'decrease') {
                item.cantidad--;
                if (item.cantidad === 0) {
                    // Si la cantidad es 0, lo eliminamos
                    carrito.splice(index, 1);
                }
            }
        }

        // Botón de borrar
        if (e.target.closest('.btn-remove-from-cart')) {
            const index = parseInt(e.target.closest('.btn-remove-from-cart').dataset.index);
            // Usamos splice para borrar únicamente el elemento en la posición 'index'
            carrito.splice(index, 1);
        }

        guardarCarrito();
        renderizarCarrito();
    };

    const actualizarBotonPedidos = () => {
        const btnPedidos = document.getElementById('btn-pedidos');
        const cartCount = document.getElementById('cart-count');
        if (!btnPedidos || !cartCount) return;

        const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

        if (totalItems > 0) {
            cartCount.textContent = totalItems;
            cartCount.style.display = 'inline-block';
        } else {
            cartCount.style.display = 'none';
        }
    };

    // --- 4. MANEJO DE EVENTOS ---

    if (filtrosContainer) {
        filtrosContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-filtro')) {
                document.querySelectorAll('.btn-filtro').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');

                const categoria = e.target.dataset.categoria;
                const productosFiltrados = categoria === 'todos' ? productos : productos.filter(p => p.categoria === categoria);
                renderizarProductos(productosFiltrados);
            }
        });
    }

    // --- LÓGICA DEL MODAL ---
    const modalElement = document.getElementById('addProductModal');
    if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        const modalProductName = document.getElementById('modal-product-name');
        const modalProductImage = document.getElementById('modal-product-image');
        const modalProductIngredients = document.getElementById('modal-product-ingredients');
        const modalObservations = document.getElementById('product-observations');
        const btnAddToCartModal = document.getElementById('btn-add-to-cart-modal');

        // Cantidad en el modal
        const quantityInput = document.getElementById('product-quantity-modal');
        const btnDecrease = document.getElementById('btn-decrease-quantity-modal');
        const btnIncrease = document.getElementById('btn-increase-quantity-modal');
        let currentProductId = null;

        // Abrir el modal al hacer clic en el '+'
        if (menuContainer) {
            menuContainer.addEventListener('click', e => {
                if (e.target.closest('.add-icon')) {
                    currentProductId = parseInt(e.target.closest('.add-icon').dataset.id);
                    const producto = productos.find(p => p.id === currentProductId);

                    modalProductName.textContent = producto.nombre;
                    modalProductImage.src = producto.imagen;
                    modalProductIngredients.textContent = `Ingredientes: ${producto.ingredientes}`;
                    modalObservations.value = '';
                    quantityInput.value = 1; // Resetea la cantidad a 1
                    modal.show();
                }
            });
        }

        // Botones de cantidad del modal
        btnDecrease.addEventListener('click', () => {
            let quantity = parseInt(quantityInput.value);
            if (quantity > 1) {
                quantityInput.value = quantity - 1;
            }
        });

        btnIncrease.addEventListener('click', () => {
            let quantity = parseInt(quantityInput.value);
            quantityInput.value = quantity + 1;
        });

        // Botón final de "Añadir al carrito"
        btnAddToCartModal.addEventListener('click', () => {
            const cantidad = parseInt(quantityInput.value);
            const observaciones = modalObservations.value.trim();
            agregarAlCarrito(currentProductId, cantidad, observaciones);
            modal.hide();
        });
    }

    const cartItemsContainer = document.getElementById('cart-items-container');
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', actualizarCarrito);
    }

    // --- 5. INICIALIZACIÓN ---

    const urlParams = new URLSearchParams(window.location.search);
    const categoriaUrl = urlParams.get('categoria');

    if (categoriaUrl && filtrosContainer) {
        const botonFiltro = document.querySelector(`.btn-filtro[data-categoria="${categoriaUrl}"]`);
        if (botonFiltro) {
            botonFiltro.click();
        } else {
            renderizarProductos(productos);
        }
    } else {
        if (menuContainer) {
            renderizarProductos(productos);
        }
        if (filtrosContainer) {
            const primerBoton = document.querySelector('.btn-filtro[data-categoria="todos"]');
            if (primerBoton) primerBoton.classList.add('active');
        }
    }

    renderizarCarrito();

    // --- Evento para el botón de Realizar Pedido ---
    const btnRealizarPedido = document.querySelector('#cart-footer .btn-primary');
    if(btnRealizarPedido) {
        btnRealizarPedido.addEventListener('click', (e) => {
            e.preventDefault(); // Prevenimos cualquier acción por defecto
            if(carrito.length > 0) {
                // Redirigimos a la nueva página de pago
                window.location.href = 'pago.html';
            } else {
                alert('Tu carrito está vacío.');
            }
        });
    }

    // --- LÓGICA PARA EL TOGGLE DE CONTRASEÑA EN LOGIN ---
    const togglePassword = document.querySelector('#togglePassword');
    const password = document.querySelector('#password');
    const icon = togglePassword.querySelector('i');

    togglePassword.addEventListener('click', function () {
        // Toggle the type attribute
        const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
        password.setAttribute('type', type);
        
        // Toggle the icon
        icon.classList.toggle('bi-eye');
        icon.classList.toggle('bi-eye-slash');
    });

});