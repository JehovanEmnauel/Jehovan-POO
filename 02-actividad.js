 class ErrorLibroNoDisponible extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = "ErrorLibroNoDisponible";
    }
}

class Material {
    constructor(titulo, autor) {
        if (!titulo) {
            throw new Error("El título no puede estar vacio.");
        }
        if (!autor || autor.length < 3) {
            throw new Error("El autor debe tener al menos 3 caracteres.");
        }

        this.titulo = titulo;
        this.autor = autor;
        this.disponible = true;
    }

    infoLibro() {
        console.log(`
            TITULO: ${this.titulo}
            AUTOR: ${this.autor}
            DISPONIBLE: ${this.disponible ? "Sí" : "No"}
        `);
    }

    prestar() {
        if (!this.disponible) {
            throw new ErrorLibroNoDisponible(`${this.titulo} NO ESTÁ DISPONIBLE.`);
        }
        this.disponible = false;
        console.log(`${this.titulo} HA SIDO PRESTADO.`);
    }

    devolver() {
        if (this.disponible) {
            console.log(`${this.titulo} YA ESTÁ DISPONIBLE.`);
        } else {
            this.disponible = true;
            console.log(`${this.titulo} HA SIDO DEVUELTO.`);
        }
    }
}

class Libro extends Material {
    constructor(titulo, autor, numeroP) {
        super(titulo, autor);
        this.numeroP = numeroP;
    }

    mostrarInfo() {
        this.infoLibro();
        console.log(`NUMERO DE PAGINAS: ${this.numeroP}`);
    }
}

class Revista extends Material {
    constructor(titulo, autor, edicion) {
        super(titulo, autor);
        this.edicion = edicion;
    }

    mostrarInfo() {
        this.infoLibro();
        console.log(`EDICION: ${this.edicion}`);
    }
}


try {
    let biblioteca = [
        new Libro("El Principito", "efWFWF", 120),
        new Revista("National Geographic", "Varios", "Corta"),
        new Libro("Cien años de soledad", "Gabriel García Márquez", 471),
       
    ];

    biblioteca.map(material => {
        material.mostrarInfo();
        console.log("-------------------");
    });

    try {
        biblioteca[0].prestar();
        biblioteca[0].prestar(); 
    } catch (error) {
        if (error instanceof ErrorLibroNoDisponible) {
            console.error("Excepción capturada:", error.message);
        } else {
            console.error("Error general:", error.message);
        }
    }

    biblioteca[0].devolver();
    biblioteca[0].mostrarInfo();

} catch (error) {
    console.error("Error al crear material:", error.message);
}

