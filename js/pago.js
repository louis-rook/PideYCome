document.addEventListener('DOMContentLoaded', () => {

    const resumenLista = document.getElementById('resumen-lista-productos');
    const resumenCantidad = document.getElementById('resumen-cantidad-items');
    const resumenSubtotal = document.getElementById('resumen-subtotal');
    const resumenTotal = document.getElementById('resumen-total');
    const formPago = document.getElementById('form-pago');

    // 1. Cargar el carrito desde localStorage
    const carrito = JSON.parse(localStorage.getItem('carritoPyC')) || [];

    // 2. Función para mostrar los productos en el resumen
    const cargarResumenPedido = () => {
        if (carrito.length === 0 && resumenLista) {
            // Si el carrito está vacío, no se debería estar en esta página.
            // Redirigir de vuelta al menú para evitar errores.
            window.location.href = 'menu.html';
            return;
        }

        resumenLista.innerHTML = '';
        let subtotal = 0;
        let cantidadTotalItems = 0;

        carrito.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between lh-sm';
            
            li.innerHTML = `
                <div>
                    <h6 class="my-0">${item.nombre} <span class="text-muted"> (x${item.cantidad})</span></h6>
                    ${item.observaciones ? `<small class="text-muted fst-italic">${item.observaciones}</small>` : ''}
                </div>
                <span class="text-muted">$${(item.precio * item.cantidad).toLocaleString('es-CO')}</span>
            `;

            resumenLista.appendChild(li);
            subtotal += item.precio * item.cantidad;
            cantidadTotalItems += item.cantidad;
        });

        // Actualizar los totales
        resumenCantidad.textContent = cantidadTotalItems;
        resumenSubtotal.textContent = `$${subtotal.toLocaleString('es-CO')}`;
        resumenTotal.textContent = `$${subtotal.toLocaleString('es-CO')}`;
    };
    
    // 3. Lógica del formulario al enviarlo
    if (formPago) {
        formPago.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevenir el envío real del formulario

            // Validación para asegurar que los campos no estén vacíos
            if (!formPago.checkValidity()) {
                e.stopPropagation();
                formPago.classList.add('was-validated');
                return;
            }

            // lógica para enviar los datos a un servidor real.
            // Por ahora, simularemos una confirmación exitosa.

            // Limpiamos el carrito de localStorage
            localStorage.removeItem('carritoPyC');

            // Mostramos un mensaje de éxito y redirigimos
            alert('¡Pedido realizado con éxito! Gracias por tu compra.');
            window.location.href = 'index.html';
        });
    }

    // --- INICIALIZACIÓN ---
    cargarResumenPedido();
});