/**
 * Función que calcula el factorial de un número entero no negativo (n!).
 * @param {number} n - El número al que se le calculará el factorial.
 * @returns {number} El factorial del número.
 */
function calcularFactorial(n) {
    if (n < 0) {
        
        return NaN; 
    }
    if (n === 0 || n === 1) {
        return 1;
    }

    let resultado = 1;
    for (let i = 2; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}



function ejecutarCalculadoraFactorial() {
    let numero;
    let entradaValida = false;
    let entradaUsuario;

    
    while (!entradaValida) {
      
        entradaUsuario = prompt("Por favor, introduce un número entero positivo para calcular su factorial:");

    
        if (entradaUsuario === null) {
            alert("Operación cancelada por el usuario.");
            return; 
        }

      
        numero = Number(entradaUsuario);

       
        
        if (!isNaN(numero) && Number.isInteger(numero) && numero >= 0) {
            entradaValida = true;
        } else {
            
            alert("Error: El dato introducido NO es un número entero positivo válido. Por favor, intenta de nuevo.");
            console.error(`Dato inválido introducido: ${entradaUsuario}`);
        }
    }

    
    const resultadoFactorial = calcularFactorial(numero);
    
   
    console.log(`Cálculo de Factorial: ${numero}!`);
    console.log(`El factorial de ${numero} es: ${resultadoFactorial}`);

  
    const elementoResultado = document.getElementById('resultado');
    if (elementoResultado) {
        elementoResultado.innerHTML = `
            <h2>Resultado:</h2>
            <p>El factorial de <strong>${numero}</strong> (o ${numero}!) es:</p>
            <p style="font-size: 2em; font-weight: bold; color: pink;">${resultadoFactorial}</p>
        `;
    }
}


ejecutarCalculadoraFactorial();