document.addEventListener('DOMContentLoaded', function () {

    // ==========================================================
    // --- LÓGICA PARA BOTÓN DE MENÚ ----
    // ==========================================================
    const menuToggle = document.getElementById("menu-toggle");
    const wrapper = document.getElementById("admin-wrapper");

    if (menuToggle && wrapper) {
        menuToggle.addEventListener("click", function () {
            wrapper.classList.toggle("toggled");
        });
    }

    // ==========================================================
    // --- LÓGICA PARA CAMBIAR VISTAS DEL DASHBOARD ---
    // ==========================================================
    const sidebarLinks = document.querySelectorAll('#sidebar-wrapper .list-group-item-action');
    const adminViews = document.querySelectorAll('.admin-view');
    sidebarLinks.forEach(link => {
        if (link.href.includes('login.html')) return;
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const viewId = this.dataset.view;
            if (!viewId) return;
            sidebarLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            adminViews.forEach(view => view.classList.add('d-none'));
            const viewToShow = document.getElementById(`view-${viewId}`);
            if (viewToShow) viewToShow.classList.remove('d-none');
        });
    });

    // ==========================================================
    // --- DATOS DE EJEMPLO ---
    // ==========================================================
    let productos = [
        { id: 1, nombre: 'Huevos Napolitanos', precio: 17000, imagen: 'img/hnapo.jpg', categoria: 'desayunos', descripcion: 'Huevos pochados sobre una base de tostada rústica, bañados en salsa napolitana casera y queso parmesano.', ingredientes: 'Huevo, pan, salsa de tomate, queso parmesano, albahaca.', estado: 'Activo' },
        { id: 2, nombre: 'Pizza de Pepperoni', precio: 28000, imagen: 'img/pizza.jpg', categoria: 'platos-principales', descripcion: 'Pizza clásica con una generosa capa de pepperoni, queso mozzarella fresco y nuestra salsa secreta.', ingredientes: 'Masa, salsa de tomate, queso mozzarella, pepperoni.', estado: 'Activo' },
        { id: 3, nombre: 'Mojito Clásico', precio: 19000, imagen: 'img/mojito.jpg', categoria: 'bebidas', descripcion: 'Refrescante cóctel cubano con ron, hierbabuena fresca, lima, azúcar y un toque de soda.', ingredientes: 'Ron blanco, hierbabuena, lima, azúcar, soda.', estado: 'Inactivo' },
        { id: 8, nombre: 'Cheesecake de Fresa', precio: 17000, imagen: 'img/torta.jpeg', categoria: 'postres', descripcion: 'Suave y cremoso pastel de queso sobre una base de galleta, cubierto con una deliciosa salsa de fresas.', ingredientes: 'Queso crema, galleta, mantequilla, fresas, azúcar.', estado: 'Activo' }
    ];

    let usuarios = [
        { id: 1, terceroId: 101, nombre: 'Admin General', tipoDoc: 'Cédula de Ciudadanía', numDoc: '123456', direccion: 'Cra 10 #20-30', telefono: '3001112233', email: 'admin@pidecome.com', cargoId: 1, username: 'admin_user', password: 'password123', estado: 'Activo' },
        { id: 2, terceroId: 102, nombre: 'Juan Chef', tipoDoc: 'Cédula de Ciudadanía', numDoc: '789012', direccion: 'Calle 5 #15-1', telefono: '3104445566', email: 'cocina@pidecome.com', cargoId: 2, username: 'chef_juan', password: 'password456', estado: 'Activo' },
        { id: 3, terceroId: 103, nombre: 'Ana Cajera', tipoDoc: 'Cédula de Ciudadanía', numDoc: '345678', direccion: 'Av. Principal #40', telefono: '3207778899', email: 'ventas@pidecome.com', cargoId: 3, username: 'caja_ana', password: 'password789', estado: 'Inactivo' }
    ];

    let pedidos = [
        { id: 1024, cliente: 'Carlos Rivas', total: 47000, items: [{ nombre: 'Pizza de Pepperoni', cant: 1 }, { nombre: 'Mojito Clásico', cant: 1 }], estado: 'Pago por confirmar', metodoPago: 'Efectivo' },
        { id: 1025, cliente: 'Ana Gómez', total: 28000, items: [{ nombre: 'Pizza de Pepperoni', cant: 1 }], estado: 'Pago confirmado', metodoPago: 'PSE' },
        { id: 1026, cliente: 'Luis Fernandez', total: 26000, items: [{ nombre: 'Jugo de Sandía', cant: 1 }, { nombre: 'Cheesecake de Fresa', cant: 1 }], estado: 'En preparación', metodoPago: 'Transferencia' },
        { id: 1027, cliente: 'Maria Jose', total: 23000, items: [{ nombre: 'Pancakes con Frutos Rojos', cant: 1 }], estado: 'Listo para entregar', metodoPago: 'Datafono' },
        { id: 1028, cliente: 'Pedro Perez', total: 17000, items: [{ nombre: 'Huevos Napolitanos', cant: 1 }], estado: 'Pedido entregado', metodoPago: 'Efectivo' },
        { id: 1029, cliente: 'Laura Torres', total: 19000, items: [{ nombre: 'Mojito', cant: 1 }], estado: 'Cancelado', metodoPago: 'PSE' },
    ];

    // ==========================================================
    // --- LÓGICA PARA GESTIÓN DE MENÚ ---
    // ==========================================================
    const productTableBody = document.getElementById('product-table-body');
    const productModalEl = document.getElementById('productAdminModal');
    if (productModalEl) {
        const productModal = new bootstrap.Modal(productModalEl);
        const productForm = document.getElementById('product-form');
        const modalTitle = document.getElementById('productAdminModalLabel');
        const btnSaveProduct = document.getElementById('btn-save-product');

        const renderProductTable = () => {
            if (!productTableBody) return;
            productTableBody.innerHTML = '';
            productos.forEach(p => {
                const row = document.createElement('tr');
                row.className = p.estado === 'Inactivo' ? 'table-secondary text-muted' : '';
                row.innerHTML = `
                    <td><img src="${p.imagen}" alt="${p.nombre}" width="70" class="rounded ${p.estado === 'Inactivo' ? 'opacity-50' : ''}"></td>
                    <td style="${p.estado === 'Inactivo' ? 'text-decoration: line-through;' : ''}">${p.nombre}</td>
                    <td>${p.categoria}</td>
                    <td>$${p.precio.toLocaleString('es-CO')}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary btn-edit-product" data-id="${p.id}"><i class="bi bi-pencil-square"></i></button>
                        ${p.estado === 'Activo'
                        ? `<button class="btn btn-sm btn-outline-danger btn-toggle-status-product" data-id="${p.id}" title="Inactivar"><i class="bi bi-trash"></i></button>`
                        : `<button class="btn btn-sm btn-outline-success btn-toggle-status-product" data-id="${p.id}" title="Activar"><i class="bi bi-check-circle-fill"></i></button>`
                    }
                    </td>
                `;
                productTableBody.appendChild(row);
            });
        };

        document.getElementById('btn-add-product')?.addEventListener('click', () => {
            modalTitle.textContent = 'Añadir Nuevo Producto';
            productForm.reset();
            document.getElementById('product-id').value = '';
        });

        productTableBody?.addEventListener('click', (e) => {
            const button = e.target.closest('button');
            if (!button) return;
            const id = button.dataset.id;

            if (button.classList.contains('btn-edit-product')) {
                const producto = productos.find(p => p.id == id);
                if (producto) {
                    modalTitle.textContent = 'Editar Producto';
                    document.getElementById('product-id').value = producto.id;
                    document.getElementById('product-name').value = producto.nombre;
                    document.getElementById('product-description').value = producto.descripcion;
                    document.getElementById('product-ingredients').value = producto.ingredientes;
                    document.getElementById('product-category').value = producto.categoria;
                    document.getElementById('product-price').value = producto.precio;
                    document.getElementById('product-image').value = producto.imagen;
                    productModal.show();
                }
            }

            if (button.classList.contains('btn-toggle-status-product')) {
                const index = productos.findIndex(p => p.id == id);
                if (index > -1) {
                    productos[index].estado = productos[index].estado === 'Activo' ? 'Inactivo' : 'Activo';
                    renderProductTable();
                }
            }
        });

        btnSaveProduct?.addEventListener('click', () => {
            const id = document.getElementById('product-id').value;
            const formData = {
                nombre: document.getElementById('product-name').value,
                descripcion: document.getElementById('product-description').value,
                ingredientes: document.getElementById('product-ingredients').value,
                categoria: document.getElementById('product-category').value,
                precio: parseInt(document.getElementById('product-price').value),
                imagen: document.getElementById('product-image').value
            };
            if (id) {
                const index = productos.findIndex(p => p.id == id);
                if (index > -1) productos[index] = { ...productos[index], ...formData };
            } else {
                formData.id = Date.now();
                formData.estado = 'Activo';
                productos.push(formData);
            }
            renderProductTable();
            productModal.hide();
        });

        renderProductTable();
    }

    // ==========================================================
    // --- LÓGICA PARA GESTIÓN DE USUARIOS ---
    // ==========================================================
    const userTableBody = document.getElementById('user-table-body');
    const userModalEl = document.getElementById('addUserAdminModal');
    if (userModalEl) {
        const userModal = new bootstrap.Modal(userModalEl);
        const userForm = document.getElementById('user-form');
        const userModalTitle = document.getElementById('addUserAdminModalLabel');
        const btnFinishUser = document.getElementById('btn-finish-user');

        const cargoMap = { 1: 'Administrador', 2: 'Cocinero', 3: 'Mesero/Cajero' };
        const cargoBadgeMap = { 1: 'bg-success', 2: 'bg-warning text-dark', 3: 'bg-info text-dark' };

        const renderUserTable = () => {
            if (!userTableBody) return;
            userTableBody.innerHTML = '';
            usuarios.forEach(u => {
                const row = document.createElement('tr');
                row.className = u.estado === 'Inactivo' ? 'table-secondary text-muted' : '';
                row.innerHTML = `
                    <td style="${u.estado === 'Inactivo' ? 'text-decoration: line-through;' : ''}">${u.username}</td>
                    <td>${u.email}</td>
                    <td><span class="badge ${cargoBadgeMap[u.cargoId]}">${cargoMap[u.cargoId]}</span></td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary btn-edit-user" data-id="${u.id}"><i class="bi bi-pencil-square"></i></button>
                        ${u.estado === 'Activo'
                        ? `<button class="btn btn-sm btn-outline-danger btn-toggle-status-user" data-id="${u.id}" title="Inactivar"><i class="bi bi-trash"></i></button>`
                        : `<button class="btn btn-sm btn-outline-success btn-toggle-status-user" data-id="${u.id}" title="Activar"><i class="bi bi-check-circle-fill"></i></button>`
                    }
                    </td>
                `;
                userTableBody.appendChild(row);
            });
        };

        userTableBody?.addEventListener('click', e => {
            const button = e.target.closest('button');
            if (!button) return;
            const id = button.dataset.id;

            if (button.classList.contains('btn-edit-user')) {
                const user = usuarios.find(u => u.id == id);
                if (user) {
                    userModalTitle.textContent = 'Editar Usuario';
                    document.getElementById('user-nombre').value = user.nombre;
                    document.getElementById('user-tipodoc').value = user.tipoDoc;
                    document.getElementById('user-numdoc').value = user.numDoc;
                    document.getElementById('user-direccion').value = user.direccion;
                    document.getElementById('user-telefono').value = user.telefono;
                    document.getElementById('user-email').value = user.email;
                    document.getElementById('user-cargo').value = user.cargoId;
                    document.getElementById('user-username').value = user.username;
                    document.getElementById('user-password').value = user.password;
                    userForm.dataset.editingId = user.id;
                    userModal.show();
                }
            }

            if (button.classList.contains('btn-toggle-status-user')) {
                const index = usuarios.findIndex(u => u.id == id);
                if (index > -1) {
                    usuarios[index].estado = usuarios[index].estado === 'Activo' ? 'Inactivo' : 'Activo';
                    renderUserTable();
                }
            }
        });

        btnFinishUser?.addEventListener('click', () => {
            const id = userForm.dataset.editingId;
            const formData = {
                nombre: document.getElementById('user-nombre').value,
                tipoDoc: document.getElementById('user-tipodoc').value,
                numDoc: document.getElementById('user-numdoc').value,
                direccion: document.getElementById('user-direccion').value,
                telefono: document.getElementById('user-telefono').value,
                email: document.getElementById('user-email').value,
                cargoId: parseInt(document.getElementById('user-cargo').value),
                username: document.getElementById('user-username').value,
                password: document.getElementById('user-password').value,
            };

            if (id) {
                const index = usuarios.findIndex(u => u.id == id);
                if (index > -1) usuarios[index] = { ...usuarios[index], ...formData };
            } else {
                formData.id = Date.now();
                formData.terceroId = Date.now() + 1;
                formData.estado = 'Activo';
                usuarios.push(formData);
            }
            renderUserTable();
            userModal.hide();
        });

        const steps = userModalEl.querySelectorAll('.modal-step');
        const btnPrev = userModalEl.querySelector('#btn-prev-user');
        const btnNext = userModalEl.querySelector('#btn-next-user');
        let currentStep = 1;
        const totalSteps = steps.length;

        const updateButtons = () => {
            btnPrev.style.display = (currentStep > 1) ? 'inline-block' : 'none';
            btnNext.style.display = (currentStep < totalSteps) ? 'inline-block' : 'none';
            btnFinishUser.style.display = (currentStep === totalSteps) ? 'inline-block' : 'none';
        };

        const showStep = (stepNumber) => {
            steps.forEach(step => step.classList.toggle('d-none', parseInt(step.dataset.step) !== stepNumber));
            updateButtons();
        };

        btnNext.addEventListener('click', () => { if (currentStep < totalSteps) { currentStep++; showStep(currentStep); } });
        btnPrev.addEventListener('click', () => { if (currentStep > 1) { currentStep--; showStep(currentStep); } });
        userModalEl.addEventListener('show.bs.modal', (e) => {
            if (!e.relatedTarget || !e.relatedTarget.classList.contains('btn-edit-user')) {
                userModalTitle.textContent = 'Añadir Nuevo Usuario';
                userForm.reset();
                delete userForm.dataset.editingId;
            }
            currentStep = 1;
            showStep(currentStep);
        });

        renderUserTable();
    }

    // ==========================================================
    // --- LÓGICA PARA GESTIÓN DE PEDIDOS ---
    // ==========================================================
    const kanbanBoard = document.querySelector('.kanban-board');
    if (kanbanBoard) {
        const cols = {
            porConfirmar: document.getElementById('col-por-confirmar'),
            enCocina: document.getElementById('col-en-cocina'),
            listos: document.getElementById('col-listos'),
            entregados: document.getElementById('col-entregados'),
            cancelados: document.getElementById('col-cancelados'),
        };

        const estadoAColumna = {
            'Pago por confirmar': 'porConfirmar',
            'Pago confirmado': 'enCocina',
            'Pedido recibido': 'enCocina',
            'En preparación': 'enCocina',
            'Listo para entregar': 'listos',
            'Pedido entregado': 'entregados',
            'Cancelado': 'cancelados',
        };

        // Reglas de transición de estados
        const transicionesValidas = {
            'Pago por confirmar': ['Pago confirmado', 'Cancelado'],
            'Pago confirmado': ['Pedido recibido'],
            'Pedido recibido': ['En preparación'],
            'En preparación': ['Listo para entregar'],
            'Listo para entregar': ['Pedido entregado'],
            'Pedido entregado': [],
            'Cancelado': [],
        };

        const renderPedidosBoard = () => {
            Object.values(cols).forEach(col => { if (col) col.innerHTML = ''; });

            pedidos.forEach(pedido => {
                const columnaDestino = estadoAColumna[pedido.estado];
                if (cols[columnaDestino]) {
                    const card = document.createElement('div');
                    card.className = `order-card ${pedido.estado === 'Cancelado' ? 'cancelled' : ''}`;
                    card.dataset.id = pedido.id;

                    const opcionesSiguientes = transicionesValidas[pedido.estado] || [];
                    const statusOptions = opcionesSiguientes.length > 0
                        ? opcionesSiguientes.map(estado => `<li><a class="dropdown-item change-status" href="#" data-status="${estado}">${estado}</a></li>`).join('')
                        : '<li><span class="dropdown-item disabled">No hay más acciones</span></li>';

                    // Botón de cancelar directo
                    const cancelButton = pedido.estado === 'Pago por confirmar'
                        ? `<button class="btn btn-sm btn-danger change-status" data-status="Cancelado" title="Cancelar Pedido"><i class="bi bi-x-lg"></i></button>`
                        : '';

                    const dropdownButton = opcionesSiguientes.length > 0 && pedido.estado !== 'Pago por confirmar'
                        ? `<div class="dropdown">
                                <button class="btn btn-sm btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">Acciones</button>
                                <ul class="dropdown-menu dropdown-menu-end">${statusOptions}</ul>
                           </div>`
                        : '';

                    const confirmButton = pedido.estado === 'Pago por confirmar'
                        ? `<button class="btn btn-sm btn-success change-status" data-status="Pago confirmado">Confirmar Pago</button>`
                        : '';

                    card.innerHTML = `
                        <div class="order-card-header">
                            <span class="order-card-id">#${pedido.id}</span>
                            <span class="status-badge status-${pedido.estado.toLowerCase().replace(/ /g, '-')}">${pedido.estado}</span>
                        </div>
                        <div class="order-card-body">
                            <strong>Cliente:</strong> ${pedido.cliente}
                            <ul>${pedido.items.map(item => `<li>- ${item.nombre} (x${item.cant})</li>`).join('')}</ul>
                        </div>
                        <div class="order-card-footer d-flex justify-content-between align-items-center">
                            <span class="order-card-total">$${pedido.total.toLocaleString('es-CO')}</span>
                            <div class="d-flex gap-2">
                                ${confirmButton}
                                ${dropdownButton}
                                ${cancelButton}
                            </div>
                        </div>
                    `;
                    cols[columnaDestino].appendChild(card);
                }
            });
        };

        kanbanBoard.addEventListener('click', e => {
            const button = e.target.closest('.change-status');
            if (!button) return;

            e.preventDefault();
            const cardElement = button.closest('.order-card');
            const pedidoId = parseInt(cardElement.dataset.id);
            const nuevoEstado = button.dataset.status;

            const index = pedidos.findIndex(p => p.id === pedidoId);
            if (index > -1) {
                // Confirmación para cancelar
                if (nuevoEstado === 'Cancelado' && !confirm(`¿Estás seguro de que quieres cancelar el pedido #${pedidoId}?`)) {
                    return;
                }
                pedidos[index].estado = nuevoEstado;
                renderPedidosBoard();
            }
        });

        // --- INICIALIZACIÓN ---
        renderPedidosBoard();
    }

    // ==========================================================
    // --- LÓGICA PARA EL DASHBOARD DE REPORTES ---
    // ==========================================================
    const viewReportes = document.getElementById('view-reportes');
    if (viewReportes) {
        // 1. Registrar el nuevo plugin para que esté disponible en todos los gráficos
        Chart.register(ChartDataLabels);

        // --- GRÁFICO 1: VENTAS POR DÍA (BARRAS) ---
        const ctxVentas = document.getElementById('ventasPorDiaChart');
        if (ctxVentas) {
            new Chart(ctxVentas, {
                type: 'bar',
                data: {
                    labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                    datasets: [{
                        label: 'Ventas',
                        data: [500000, 420000, 580000, 750000, 720000, 950000, 700000],
                        backgroundColor: 'rgba(255, 109, 34, 0.8)',
                        borderColor: 'rgba(255, 109, 34, 1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    scales: { y: { beginAtZero: true } },
                    plugins: {
                        legend: { display: false },
                        datalabels: { display: false } // Desactiva las etiquetas para este gráfico
                    }
                }
            });
        }

        // --- GRÁFICO 2: PRODUCTOS MÁS VENDIDOS (PIE) ---
        const ctxProductos = document.getElementById('productosMasVendidosChart');
        if (ctxProductos) {
            new Chart(ctxProductos, {
                type: 'doughnut',
                data: {
                    labels: ['Pizza', 'Hamburguesa', 'Bebidas', 'Pollo'],
                    datasets: [{
                        label: 'Productos',
                        data: [35, 25, 20, 20],
                        backgroundColor: ['#ff6d22', '#198754', '#0dcaf0', '#ffc107'],
                        hoverOffset: 4
                    }]
                },
                options: {
                    plugins: {
                        legend: { position: 'bottom' },
                        datalabels: { display: false } // Desactiva las etiquetas aquí también
                    }
                }
            });
        }

        // --- GRÁFICO 3: MÉTODOS DE PAGO ---
        const ctxMetodos = document.getElementById('metodosDePagoChart');
        if (ctxMetodos) {
            new Chart(ctxMetodos, {
                type: 'pie',
                data: {
                    labels: ['Efectivo', 'Transferencia', 'Datafono', 'PSE/TC'],
                    datasets: [{
                        label: 'Métodos de Pago',
                        data: [40, 25, 25, 10],
                        backgroundColor: ['#198754', '#6f42c1', '#0d6efd', '#ff6d22'],
                        hoverOffset: 4
                    }]
                },
                options: {
                    plugins: {
                        // 2. Desactiva la leyenda original para dar más espacio
                        legend: {
                            display: false
                        },
                        // 3. Configuramos las nuevas etiquetas 
                        datalabels: {
                            formatter: (value, ctx) => {
                                const datapoints = ctx.chart.data.datasets[0].data;
                                const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                                const percentage = (value / total * 100).toFixed(0);
                                return `${percentage}%`;
                            },
                            color: '#fff',
                            font: {
                                weight: 'bold',
                                size: 14
                            }
                        }
                    }
                }
            });
        }

        // --- GRÁFICO 4: PEDIDOS POR HORA (LÍNEA) ---
        const ctxHoras = document.getElementById('pedidosPorHoraChart');
        if (ctxHoras) {
            new Chart(ctxHoras, {
                type: 'line',
                data: {
                    labels: ['11am', '12pm', '1pm', '2pm', '3pm', '7pm', '8pm', '9pm'],
                    datasets: [{
                        label: 'Número de Pedidos',
                        data: [5, 15, 25, 20, 8, 18, 30, 22],
                        fill: false,
                        borderColor: 'rgba(255, 109, 34, 1)',
                        tension: 0.1
                    }]
                },
                options: {
                    scales: { y: { beginAtZero: true } },
                    plugins: {
                        legend: { display: false },
                        datalabels: { display: false } // Desactivamos las etiquetas para este gráfico
                    }
                }
            });
        }
    }
});

