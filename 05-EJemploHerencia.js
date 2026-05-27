class Persona{
    constructor(nombre,apellido,curp){
        this.nombre=nombre;
        this.apellido=apellido;
        this.curp=curp;
    }
    mostrarInfo(){
        return console.log(`
            NOMBRE:${this.nombre}
           APELLIDO:${this.apellido}
           CURP:${this.curp} 
           `);
    }
}

class Estudiante extends Persona{
    constructor(nombre,apellido,curp,carrera,matricula,semestre){
        super(nombre,apellido,curp)
        this.carrera=carrera;
        this.matricula=matricula;
        this.semestre=semestre;
    }
    infoEstudiante(){
        return console.log(`
            ${this.mostrarInfo}
            NOMBRE:${this.nombre}
            APELLIDO:${this.apellido}
            CURP:${this.curp}
            CARRERA:${this.carrera}
            MATRICULA:${this.matricula}
            SEMESTRE:${this.semestre}
        `);

    }
}

class Docente extends Persona{
    constructor(nombre,apellido,curp,puesto,clave,departamento,matricula,semestre,carrera){
        super(nombre,apellido,curp,matricula,carrera,semestre)
        this.puesto=puesto;
        this.clave=clave;
        this.departamento=departamento;
    }
    infoDocente(){
        return console.log(`
            NOMBRE:${this.nombre}
            APELLIDO:${this.apellido}
            CURP:${this.curp}
            CARRERA:${this.carrera}
            MATRICULA:${this.matricula}
            SEMESTRE:${this.semestre}
            PUESTO:${this.puesto}
            CLAVE:${this.clave}
            DEPERTAMENTO:${this.departamento}
        `);
        

    }
}
let alumno1=new Docente("Jehovan","Escofie","3313032","ISC",203168,"2do Semestre","Docente","dwdhwudh0","Encargado");
alumno1.infoDocente();
