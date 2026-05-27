function datos(){

    let informacion=[
        {
            nombre:"Jehovan",
            edad:18,
            curp:"123"
        },
        {
            nombre:"Lius",
            edad:24,
            curp:"12345"

        },
        {
            nombre:"tilin",
            edad:15,
            curp:"123456"
        }
        ]
        informacion.map((info)=>{
            console.log(`Mi nombre es ${info.nombre} y tengo ${info.edad} años`);
            });
        //esta es la sintaxis correcta de .map xdddd
        
        
        
}
datos()