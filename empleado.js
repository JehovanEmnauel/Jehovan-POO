class validarE extends Error {
    constructor(message){
        super(message);
        this.name = "validarE";
        this.codigo = 404;
    }
}

class Empleado {
    #RFC
    #nombre
    #Tiempodenacido
    #Hextra
    #PxHE

    constructor(RFC,nombre,Tiempodenacido,Hextra,PxHE) {
        if(!RFC || RFC.length <= 4){
            throw new validarE("RFC inválido");
        }
            
        if(!nombre){
            throw new validarE("Nombre vacío");
        }
            
        if(typeof Tiempodenacido !== "number" || Tiempodenacido <=0){
            throw new validarE("Edad inválida");
        }
            
        if(typeof Hextra !== "number" || Hextra <= 0){
            throw new validarE("Horas extra inválidas");
        }
            
        if(typeof PxHE !== "number" || PxHE <= 0){
            throw new validarE("Pago por hora extra inválido");
        }
            

        this.#RFC = RFC;
        this.#nombre = nombre;
        this.#Tiempodenacido = Tiempodenacido;
        this.#Hextra = Hextra;
        this.#PxHE = PxHE;
    }

    get RFC(){
        return this.#RFC;
    }
    set RFC(ValidarRFC){
        this.#RFC=ValidarRFC;
    }

    get nombre(){
        return this.#nombre;
    }
    set nombre(validarN){
        this.#nombre=validarN;
    }
    
    get Tiempodenacido(){
        return this.#Tiempodenacido;
    }
    set Tiempodenacido(edad){
        this.#Tiempodenacido=edad;
    }

    get horasextra(){
        return this.#Hextra;
    }
    set horasextra(Hextraa){
        this.#Hextra=Hextraa;
    }

    get pagohoraextra(){
        return this.#PxHE;
    }
    set pagohoraextra(Pagoextra){
        this.#PxHE=Pagoextra;
    }

    calcularHE(){ return this.#Hextra * this.#PxHE; }

    mostrar(){
        return (`
        NOMBRE: ${this.nombre}
        EDAD: ${this.Tiempodenacido}
        RFC: ${this.#RFC}`);
    }
}

class Sueldo extends Empleado {
    #sueldoB; #impuestos;

    constructor(RFC,nombre,Tiempodenacido,Hextra,PxHE,sueldobase,impuestos){
        super(RFC,nombre,Tiempodenacido,Hextra,PxHE);

        if (typeof sueldobase !== "number" || sueldobase <= 0){
            throw new validarE("Sueldo base inválido");
        }

        if (typeof impuestos !== "number" || impuestos <= 0){
            throw new validarE("Impuestos inválidos");
        }

        this.#sueldoB = sueldobase;
        this.#impuestos = impuestos;
    }

    sueldoBruto(){
        return this.#sueldoB + this.calcularHE();
    }
    sueldoNeto(){
        return this.sueldoBruto() * 0.84;
    }

    mostrarAll(){
        return (`
        ${this.mostrar()}
        SUELDO BASE: $${this.#sueldoB}
        PAGOS POR HORAS EXTRA: $${this.calcularHE()}
        SUELDO BRUTO: $${this.sueldoBruto()}
        SUELDO NETO: $${this.sueldoNeto()}`);
    }
}

try {
    const empleadoo = new Sueldo("RFCJAJAJ", "papupro", 20, 10, 40, 1000, 30);
    console.log(empleadoo.mostrarAll());
} catch (error) {
    console.error(`Error: "${error.message}"`);
}
