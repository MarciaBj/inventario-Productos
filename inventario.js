//Definición de la clase Producto para gestionar el inventario
class Producto {
    // Constructor: inicializa las propiedades del producto cuando se crea una nueva instancia
    constructor(nombre, precio, stock){
        this.nombre = nombre
        this.precio = precio
        this.stock = stock
    }
    // Método para vender una cantidad específica del producto
    vender(cantidad){
        // Verifica si hay stock suficiente antes de realizar la venta
        if(cantidad <= this.stock) {
            this.stock -= cantidad
            return `Venta realizada: ${cantidad} unidad(es) de ${this.nombre}. Stock restante: ${this.stock}`
        }else {
            return `No hay suficiente stock de ${this.nombre} para realizar la venta`
        }
    }

    // Método para aumentar el stock del producto
    reponer(cantidad) {
        this.stock += cantidad; // Incrementa el stock
        return `Stock de ${this.nombre} aumentado a ${this.stock}.`;
    }

    // Getter: permite acceder a la información formateada del producto como si fuera una propiedad
    get informacion() {
        return `Producto: ${this.nombre} | Precio: $${this.precio} | Stock: ${this.stock}`;
    }

    // Método estático: se llama directamente desde la clase, no desde las instancias
    // Compara dos productos y devuelve el nombre del más caro
    static compararPrecio(prodA, prodB) {
        return prodA.precio > prodB.precio ? prodA.nombre : prodB.nombre;
    }
}

// Creación de instancias (objetos) de la clase Producto
const prod1 = new Producto('Teclado', 25000, 10)
const prod2 = new Producto('Mouse', 12000, 5)

// Pruebas de los métodos del producto
console.log(prod1.informacion) // Muestra estado inicial del producto
console.log(prod1.vender(3))  // Simula venta de 3 unidades
console.log(prod1.reponer(5)) // Repone 5 unidades al stock
console.log(prod1.informacion) // Muestra estado actualizado

// Uso del método estático para comparar precios
console.log(`El producto más caro es: ${Producto.compararPrecio(prod1, prod2)}`)

// Array de productos para demostrar filtrado
const listaProductos = [prod1, prod2, new Producto('Monitor', 55000, 2)]

// Filter con arrow function: crea nuevo array solo con productos de stock < 5
const productosBajoStock = listaProductos.filter(prod => prod.stock < 5)

// Map con arrow function: transforma cada producto a su formato de información
console.log(productosBajoStock.map(prod => prod.informacion))