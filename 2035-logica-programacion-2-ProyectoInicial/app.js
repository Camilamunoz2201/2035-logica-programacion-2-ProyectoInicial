//Buscar tipos de datos en JavaScript
function asignarTextoElemento(elemento,texto) {
    let elementoHTML = document.querySelector (elemento);
    elementoHTML.innerHTML = texto;
}
let numeroSecreto = Math.floor(Math.random() * 10) + 1; // Genera un número secreto entre 1 y 10
let intentos = 1; // Contador de intentos
let maxintentos = 3; // Número máximo de intentos permitidos
function verificarNumero() {
    //leer y conventir el valor del input , es decir obtiene el texto
    // que el usuario ingreso en el <input id="valorUsuario"> y lo convierte a numero entero.
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);  

    if (numeroUsuario < 1 || numeroUsuario > 10) {
    asignarTextoElemento('p', 'El numero debe estar entre 1 y 10');
    intentos++; // Incrementa el contador de intentos
} else if (numeroUsuario === numeroSecreto) {
    asignarTextoElemento('p', `¡Felicidades! Has acertado el numero en ${intentos} intento(s)!`);
    document.getElementById('reiniciar').removeAttribute('disabled'); // Deshabilita el botón después de acertar
} else if (numeroUsuario > numeroSecreto) {
    asignarTextoElemento('p','El numero secreto es menor que: ' + numeroUsuario);
} else if (numeroUsuario < numeroSecreto) {
    asignarTextoElemento('p','El numero secreto es mayor que: ' + numeroUsuario);
} else {
    asignarTextoElemento('p','Lo siento, el numero secreto era: ' + numeroSecreto);
}
    intentos++; // Incrementa el contador de intentos
    limpiarcaja(); // Limpia la caja de entrada
    console.log(numeroSecreto);
    }

function limpiarcaja() {
        document.getElementById('valorUsuario').value = '';
    }
function condicionesIniciales() {
    // mensajes de inciio 
    asignarTextoElemento('h1', 'Juego del numero secreto!');
    asignarTextoElemento('p', 'Indica un numero entre 1 y 10');
    numeroSecreto = Math.floor(Math.random() * 10) + 1;
    intentos = 1; // Reinicia el contador de intentos
}
function iniciarJuego() {
    let boton = document.querySelector('#boton'); // Registrar el evento SOLO una vez
    //Cada vez que alguien haga clic en el botón, ejecuta la función verificar numero()
    boton.addEventListener('click', verificarNumero); 
    }
function reiniciarJuego() {
    //Limpiar la caja de entrada
    limpiarcaja();
    //Mostrar el mensaje de bienvenida
    condicionesIniciales();
    //Reiniciar el número secreto
    //Reiniciar el contador de intentos
    //Deshabilitar el boton de nuevo juego
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();
