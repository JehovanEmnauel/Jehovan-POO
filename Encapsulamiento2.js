class Estudiantex{
    #nombre;
    #calificacion;

    constructor(nombre,calificacion){
        this.#nombre=nombre;
        this.#calificacion=calificacion;
    }

    //Metodo privado
    #validarCalificacion(valor){
        if(valor>=70 && valor<=100){
            this.#calificacion=valor;
        }else{
            console.log("Reprobaste por bot");
        }
    }

    //Getter
    get obtenercal(){
        return this.#calificacion;
    }

    //Setter, sobreescribiendo el valor de la calificacion
    set newCal(cal){
        return this.#validarCalificacion(cal);
    }

    mostrarinf(){
        console.log(`El estudiante es ${this.#nombre} y su calificacion es de ${this.#calificacion}%`)
    }

}

const a1=new Estudiantex("Jehovan",60);
a1.newCal=90;
a1.mostrarinf();