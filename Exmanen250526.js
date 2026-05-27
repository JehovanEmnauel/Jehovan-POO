class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }
}

class Mesa {
  constructor(id, menu) {
    this.id = id;
    this.menu = menu;
    this.cantidades = new Array(menu.length).fill(0);
  }

  agregarPedido(opcion, cantidad) {
    try {
      if (opcion < 0 || opcion >= this.menu.length) {
        throw new Error("Opción inválida");
      }
      if (cantidad < 0) {
        throw new Error("Cantidad inválida");
      }
      this.cantidades[opcion] += cantidad;
    } catch (error) {
      console.log("Error:", error.message);
    }
  }

  calcularTotal() {
    return this.cantidades.reduce((total, cant, i) => {
      return total + cant * this.menu[i].precio;
    }, 0);
  }

  mostrarCuenta() {
    console.log(`\n--- Mesa ${this.id} ---`);
    console.log("Producto                 Cantidad   Subtotal");
    this.menu.forEach((producto, i) => {
      if (this.cantidades[i] > 0) {
        console.log(
          `${producto.nombre.padEnd(25)} ${String(this.cantidades[i]).padEnd(9)} $${(
            this.cantidades[i] * producto.precio
          ).toFixed(2)}`
        );
      }
    });
    console.log("TOTAL: $" + this.calcularTotal().toFixed(2));
  }
}

const menu = [
  new Producto("Hamburguesa sencilla", 15),
  new Producto("Hamburguesa con queso", 18),
  new Producto("Hamburguesa especial", 20),
  new Producto("Papas fritas", 8),
  new Producto("Refresco", 5),
  new Producto("Postre", 6),
];

const mesas = Array.from({ length: 5 }, (_, i) => new Mesa(i + 1, menu));

mesas[0].agregarPedido(0, 3);
mesas[0].agregarPedido(3, 4); 
mesas[0].agregarPedido(4, 4); 

mesas[1].agregarPedido(2, 1);
mesas[1].agregarPedido(8, 2); 

mesas[2].agregarPedido(2, 3);

mesas[1].mostrarCuenta();
mesas[2].mostrarCuenta();