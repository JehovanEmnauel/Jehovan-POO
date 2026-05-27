class PersonalMedico {
    constructor(id, nombre, departamento) {
        this.id = id;
        this.nombre = nombre;
        this.departamento = departamento;
    }

    static registros = [];

    static registrar(personal) {
        PersonalMedico.registros.push(personal);
    }
}

class Doctor extends PersonalMedico {
    constructor(id, nombre, departamento, especialidad) {
        super(id, nombre, departamento); 
        this.especialidad = especialidad;
    }
}

class Enfermero extends PersonalMedico {
    constructor(id, nombre, departamento, turno) {
        super(id, nombre, departamento);
        this.turno = turno;
    }
}

const doctor1 = new Doctor(1, "Juan Pérez", "Cardiología", "Cardiólogo");
const enfermero1 = new Enfermero(2, "María López", "Urgencias", "Matutino");

PersonalMedico.registrar(doctor1);
PersonalMedico.registrar(enfermero1);

PersonalMedico.registros.map((empleado) => {
    console.log(empleado);
});
