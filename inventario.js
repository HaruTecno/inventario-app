
class Producto {
    constructor(codigo, nombre, talla, cantidad, costo) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.talla = talla;
        this.cantidad = parseInt(cantidad);
        this.costo = parseFloat(costo);
    }
}

class Inventario {
    constructor() {
        this.productos = new Map();
    }

    agregar(producto) {

        if (this.productos.has(producto.codigo)) {
            return false; 
        }
        
        this.productos.set(producto.codigo, producto);
        return true; 
    }
}

const miInventario = new Inventario();


const formulario = document.getElementById('formularioProducto');
const notificacion = document.getElementById('notificacion');

function mostrarMensaje(mensaje, tipo) {
    notificacion.textContent = mensaje;
    notificacion.className = `toast show ${tipo}`;
    
    setTimeout(() => {
        notificacion.className = notificacion.className.replace('show', '').trim();
    }, 3000);
}

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); 

    const codigo = document.getElementById('codigo').value.trim();
    const nombre = document.getElementById('nombre').value.trim();
    const talla = document.getElementById('talla').value.trim();
    const cantidad = document.getElementById('cantidad').value;
    const costo = document.getElementById('costo').value;

    if (cantidad <= 0) {
        mostrarMensaje("Error: La cantidad debe ser mayor a 0", "error");
        return;
    }

    if (costo <= 0) {
        mostrarMensaje("Error: El costo debe ser mayor a 0", "error");
        return;
    }

    const nuevoProducto = new Producto(codigo, nombre, talla, cantidad, costo);

    const fueAgregado = miInventario.agregar(nuevoProducto);

    if (fueAgregado) {
        mostrarMensaje("¡Éxito! Producto agregado correctamente.", "exito");
        formulario.reset();
        console.log("Estado actual del Map:", miInventario.productos);
    } else {
        mostrarMensaje(`Error: El código "${codigo}" ya existe en el inventario.`, "error");
    }
});