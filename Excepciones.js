/* function Divison(a,b){
    try {
        if(b===0){
            throw new Error ("No se puede dividir con 0 lol")
        }
        const resultado=a/b;
    console.log("El resultado es: ",resultado);

    } catch (error) {
        console.error(`Erorr: ${error.message}`)  
    }finally{
        console.log("Terminar y cerrar cualquier proceso");
    }
    
    
}
Divison(50,2); */

/* function Usuario(usuario){
    try {

        usuario=null;
        console.log("ACCEDIENDO AL NOMBRE...");

        if (!usuario){
            throw new Error ("NO hay datos del usuario")
        }  
    } catch (error) {
        console.error(`Error: ${error.message}`)   
    } 
}

Usuario("Jehovan"); */
class validarE extends Error{
    constructor(message){
        super(message);
        this.nombre=validarE;
        this.codigo=404;
    }
}

class UsuarioA{
    
    constructor(nombre,edad,email,password){
        if(!nombre && nombre.lenght<3){
            throw new validarE("El nombre debe tener al menos 3 caracteres")
        }
        if(edad<18){
            throw new validarE ("Debe ser mayor de edad")
        }
        if(!email.includes("@")){
            throw new validarE("El formato de correo no es validoo")
        }
       
        this.nombre=nombre;
        this.edad=edad;
        this.email=email;
        this.password=password;
    }

    setModificarpassword(newpassword){
        const validarU=/[?/$*]/
        if(newpassword.lenght<6){
            throw new validarE("La contraseña debe incluir un caracter especial y debe tener 6 digitos") 
        }
        if(!validarU.test(newpassword)){
            throw new validarE("La contraseña debe incluir un caracter especial")
        }
        this.password=newpassword;
    }

}
try {
    console.log("CREANDO USUARIO...")
    const user=new UsuarioA("J",19,"aaa@gmail.com","123456")
    user.setModificarpassword("Jehova$n12")
    console.log("Usuario",user);
    console.log("USUARIO CREADO CORRECTAMENTE.")
} catch (error) {
    console.error("NO se cumple con el objeto",error.message)
    
}
