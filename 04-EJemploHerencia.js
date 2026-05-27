class Animal{
    constructor(nombre, edad){
        this.nombre=nombre;
        this.edad=edad;
    }

    describir(){
        return console.log (`SOY ${this.nombre} Y MI EDAD ES ${this.edad} AÑOS`)
    }
}

class Perro extends Animal{
    ladrar(){
        return console.log ("*no hace nada*")
    }
}

let miFirulais=new Perro("Solovino",2);
miFirulais.describir();
miFirulais.ladrar();
