class Usuario{
    #password;
    #user;
    constructor(user,password){
        this.#user=user;
        this.#password=password;
    }


 #validarPassword(contrasena){
    return contrasena.length>=4;
 }

 #validarUsuario(usuarioo){
    return usuarioo.length>=4;
 }

 


 login(ususu,pass){
    if(this.#validarPassword(pass) && this.#validarUsuario(ususu)){
        console.log(`Bienvenido ${this.#user}`);
    }else{
        console.log("No cumple con los caracteres de usuario y contraseña")
    }
 }


 datosUser(){
    console.log(`El nombre de usuario es ${this.#user}`);
}

}



const user1=new Usuario("Jehovan")
user1.login("JEh");