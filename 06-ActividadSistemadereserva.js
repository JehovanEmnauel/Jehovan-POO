class Reserva {
  constructor(nombreCliente, numPersonas, fecha, hora) {
    this.nombreCliente = nombreCliente;
    this.numPersonas = numPersonas;
    this.fecha = fecha;
    this.hora = hora;
  }

  mostrarInfo() {
    return console.log(`Cliente: ${this.nombreCliente}, Personas: ${this.numPersonas}, Fecha: ${this.fecha}, Hora: ${this.hora}`);
  }
}

class ReservaNormal extends Reserva {
  mostrarInfo() {
    return console.log(`[NORMAL] ${super.mostrarInfo()}`);
  }
}

class ReservaVIP extends Reserva {
  constructor(nombreCliente, numPersonas, fecha, hora, beneficio) {
    super(nombreCliente, numPersonas, fecha, hora);
    this.beneficio = beneficio;
  }

  mostrarInfo() {
    return console.log(`[VIP] ${super.mostrarInfo()}, Beneficio: ${this.beneficio}`);
  }
}

class ReservaEvento extends Reserva {
  constructor(nombreCliente, numPersonas, fecha, hora, tipoEvento, capacidad) {
    super(nombreCliente, numPersonas, fecha, hora);
    this.tipoEvento = tipoEvento;
    this.capacidad = capacidad;
  }

  mostrarInfo() {
    return console.log(`[EVENTO] ${super.mostrarInfo()}, Tipo: ${this.tipoEvento}, Capacidad: ${this.capacidad}`);
  }
}

const reservas = [
  new ReservaNormal("Carlos Pérez", 2, "2026-03-10", "20:00"),
  new ReservaVIP("María López", 4, "2026-03-11", "21:00", "Mesa preferencial"),
  new ReservaEvento("Empresa XYZ", 50, "2026-03-15", "18:00", "Cena corporativa", 100)
];


reservas.map(reserva => console.log(reserva.mostrarInfo()));
