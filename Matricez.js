const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let decimales = 3; // valor por defecto

function mostrarMatriz(matriz, paso, mensaje) {
  console.log(`\n--- Paso ${paso}: ${mensaje} ---`);
  // Redondear cada valor antes de mostrar
  let matrizRedondeada = matriz.map(fila =>
    fila.map(valor => Number(valor.toFixed(decimales)))
  );
  console.table(matrizRedondeada);
}

async function pedirMatriz(n) {
  let matriz = [];
  for (let i = 0; i < n; i++) {
    const fila = await new Promise(resolve => {
      rl.question(`Fila ${i + 1} (coeficientes + término independiente): `, answer => {
        resolve(answer.trim().split(/\s+/).map(Number));
      });
    });
    matriz.push(fila);
  }
  return matriz;
}

function gaussJordan(matriz) {
  let n = matriz.length;
  let paso = 1;

  for (let i = 0; i < n; i++) {
    // Buscar fila con mayor pivote
    let maxFila = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(matriz[k][i]) > Math.abs(matriz[maxFila][i])) {
        maxFila = k;
      }
    }
    [matriz[i], matriz[maxFila]] = [matriz[maxFila], matriz[i]];

    // Normalizar pivote
    let pivote = matriz[i][i];
    if (pivote === 0) throw new Error("Sistema indeterminado o incompatible");

    for (let j = 0; j < n + 1; j++) {
      matriz[i][j] /= pivote;
    }
    mostrarMatriz(matriz, paso++, `Normalizando fila ${i + 1}`);

    // Eliminar otras filas
    for (let k = 0; k < n; k++) {
      if (k !== i) {
        let factor = matriz[k][i];
        for (let j = 0; j < n + 1; j++) {
          matriz[k][j] -= factor * matriz[i][j];
        }
        mostrarMatriz(matriz, paso++, `Eliminando fila ${k + 1} usando fila ${i + 1}`);
      }
    }
  }

  return matriz.map(fila => fila[n]);
}

(async function main() {
  // Preguntar número de decimales
  decimales = await new Promise(resolve => {
    rl.question("¿Cuántos decimales quieres mostrar? ", answer => {
      resolve(parseInt(answer) || 3); // si no pone nada, usa 3
    });
  });

  const n = await new Promise(resolve => {
    rl.question("Tamaño de la matriz (ejemplo 3 para X,Y,Z): ", answer => {
      resolve(parseInt(answer));
    });
  });

  console.log(`Ingresa una matriz de ${n}x${n+1} (coeficientes + término independiente)`);

  let matriz = await pedirMatriz(n);

  console.log("\nMatriz inicial:");
  mostrarMatriz(matriz, 0, "Matriz inicial");

  try {
    let resultados = gaussJordan(matriz);
    console.log("\nResultados finales:");
    for (let i = 0; i < resultados.length; i++) {
      console.log(`${String.fromCharCode(88 + i)} = ${resultados[i].toFixed(decimales)}`);
    }
  } catch (e) {
    console.error("Error:", e.message);
  }

  rl.close();
})();