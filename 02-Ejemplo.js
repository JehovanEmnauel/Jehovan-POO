class persona{
    constructor(nombre, edad, curp){
    this.nombre=nombre;
    this.edad=edad;
    this.curp=curp;
    }
    saludar(){
        console.log(`Hola papu soy ${this.nombre} y tengo ${this.edad} años`);
    }
}

let persona1=new persona("Jehovan", 18, "789");
persona1.saludar();

let persona2=new persona("mr. graso", 38, "sdlg");
persona2.saludar();