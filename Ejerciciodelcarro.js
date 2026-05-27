class Vehiculo {
    #velocidad
    constructor(velocidad){
        this.#velocidad = velocidad;
    }

    #ctrlVelocidad(speed){
        if (speed >=1 && speed <=180 ){
        this.#velocidad = speed;
        } else{
            console.log("Esto no esta permitido")
        }
    }

    get getVel(){
        return this.#velocidad;
    }

    set newSpeed(vel){
        return this.#ctrlVelocidad(vel);
    }

    mostrarInformacion(){
        console.log(`El vehiculo tiene velocidad de ${this.#velocidad} km/h`)
    }
}

const auto = new Vehiculo (190);
auto.newSpeed=0;
auto.getVelVel=200;
auto.mostrarInformacion();