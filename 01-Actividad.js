/*const prompt=require("prompt-sync")();
let nombre=parseInt(prompt("INGRESA EL NOMBRE"));
let matricula=parseInt(prompt("INGRESA LA MATRICULA"));
let Promedio=parseInt(prompt("INGTESA EL PROMEDIO"));

function datos(){*/

class estudiante{
    constructor(nombre, matricula,Promedio){
        this.nombre=nombre;
        this.matricula=matricula;
        this.Promedio=Promedio;

    }
    mensaje(){
        console.log(`EL ALUMNO ES ${this.nombre} Y SU PROMEDIO ES ${this.mensajereprobado()}`);
    }
    actualizar(act){
        return this.Promedio=act;
        
    }
    mensajereprobado(){
        return this.promedio >= 70 ? "REPROBADO" : "APROBADO";
    }

 }
 let alumno1=new estudiante("Jehovan","2020",80);
 alumno1.mensajereprobado(80);
 alumno1.mensaje();

 //para ver si me sirvio 

 






