class Clientes {
  constructor(nombre, ncliente, ncuenta, saldo, monto) {
    this.nombre = nombre;
    this.ncliente = ncliente;
    this.ncuenta = ncuenta;
    this.saldo = saldo;
    this.monto = monto;
    this.deuda = 0;
    this.movimientos = [];
  }

  mostrarinfo() {
    console.log(`Nombre: ${this.nombre}
Numero de cliente: ${this.ncliente}
Numero de cuenta: ${this.ncuenta}`);
  }

  consultaSaldo() {
    console.log(`Su saldo es de: ${this.saldo}`);
  }

  deposito() {
    this.saldo += this.monto;
    this.movimientos.push({ tipo: "Depósito", monto: this.monto, saldoFinal: this.saldo });
    console.log(`Saldo nuevo: ${this.saldo}`);
  }

  retiro(interes = 0.1) {
    if (this.saldo < this.monto) {
      this.deuda = (this.monto - this.saldo) * (1 + interes);
      this.movimientos.push({ 
        tipo: "Retiro fallido", 
        monto: this.monto, 
        deudaGenerada: this.deuda, 
        saldoFinal: this.saldo 
      });
      this.saldo = 0;
      console.log(`Saldo insuficiente. Se genera deuda con interés: ${this.deuda}`);
    } else {
      this.saldo -= this.monto;
      this.movimientos.push({ tipo: "Retiro exitoso", monto: this.monto, saldoFinal: this.saldo });
      console.log("Retiro exitoso");
    }
  }

  mostrarMovimientos() {
    console.log("Historial de movimientos:");
    this.movimientos.forEach((operacion, posicion) => {
      console.log(`${posicion + 1}. Tipo: ${operacion.tipo}, Monto: ${operacion.monto}, ${
        operacion.saldoFinal !== undefined 
          ? "Saldo final: " + operacion.saldoFinal 
          : "Deuda generada: " + operacion.deudaGenerada
      }`);
    });
  }
}

class CuentaAhorro extends Clientes {
  constructor(nombre, ncliente, ncuenta, saldo, monto, rendimiento) {
    super(nombre, ncliente, ncuenta, saldo, monto);
    this.rendimiento = rendimiento;
  }

  balanceRendimiento() {
    let ganancia = this.saldo * this.rendimiento;
    this.saldo += ganancia;
    this.movimientos.push({ tipo: "Rendimiento", monto: ganancia, saldoFinal: this.saldo });
    console.log(`Saldo generado: ${ganancia}, saldo total: ${this.saldo}`);
  }
}

class CuentaCorriente extends Clientes {
  constructor(nombre, ncliente, ncuenta, saldo, monto) {
    super(nombre, ncliente, ncuenta, saldo, monto);
  }
}

// Ejemplo
let pepitoCA = new CuentaAhorro("pepe", "02", "80", 2450, 2500, 0.05);

pepitoCA.mostrarinfo();
pepitoCA.consultaSaldo();
pepitoCA.deposito();
pepitoCA.balanceRendimiento();
pepitoCA.retiro(0.2);
pepitoCA.mostrarMovimientos();
