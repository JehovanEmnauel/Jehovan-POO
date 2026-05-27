class Personas{
    static clientes=[];
    constructor(nombre,edad){
        this.nombre=nombre;
        this.edad=edad;
         let objeto={nombre:this.nombre,edad:this.edad}
        Personas.clientes.push(objeto)
    }

   static getdata(){
     Personas.clientes.map((pepe)=>{
        console.log(`Mi nombre es ${pepe.nombre} y tengo ${pepe.edad} años`);});
    }
    static searchcliente(nombrecliente){
        return this.clientes.find(clin=>clin.nombre===nombrecliente)
    }
}

let clientes1=new Personas("Jehovan",19);
//clientes1.savedata();
let clientes2=new Personas("Jehova",20);
//clientes2.savedata();
let clientes3=new Personas("Jehov",21);
//clientes3.savedata();

console.log(Personas.getdata());