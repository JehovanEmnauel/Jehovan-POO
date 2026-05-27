//Calcular el area y perimetro de un rectangulo utilizando las clases de js

class Calculo{
    constructor(base, altura){
    this.base=base;
    this.altura=altura;
 }
 
 calculararea(){
    return this.base*this.altura
 }
 
 calcularperimetro(){
    return (2*this.base)+(2*this.altura)
 }

get obtenerarea(){
    return (calculararea)
}

get obteperimetro(){
    return (calcularperimetro)
}

}

let rec1=new Calculo (20,50);
console.log(rec1.calculararea())
console.log(rec1.calcularperimetro())


let rec2=new Calculo (30,10);
console.log(rec2.calculararea())
console.log(rec2.calcularperimetro())
