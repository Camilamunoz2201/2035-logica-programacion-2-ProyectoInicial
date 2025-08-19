function asignarTextoElemento(elemento,texto) {
    let elementoHTML = document.querySelector (elemento);
    elementoHTML.innerHTML = texto;
}
let numeroSecreto = Math.floor(Math.random() * 10) + 1; // Genera un número secreto entre 1 y 10
let intentos = 1; // Contador de intentos
function verificarNumero() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);  

    if (numeroUsuario < 1 || numeroUsuario > 10) {
    asignarTextoElemento('p', 'El numero debe estar entre 1 y 10');
} else if (numeroUsuario === numeroSecreto) {
    asignarTextoElemento('p', `¡Felicidades! Has acertado el numero en ${intentos} intento(s)!`);
} else if (numeroUsuario > numeroSecreto) {
    asignarTextoElemento('p','El numero secreto es menor que: ' + numeroUsuario);
} else if (numeroUsuario < numeroSecreto) {
    asignarTextoElemento('p','El numero secreto es mayor que: ' + numeroUsuario);
} else {
    asignarTextoElemento('p','Lo siento, el numero secreto era: ' + numeroSecreto);
    intentos++; // Incrementa el contador de intentos
}
    console.log(numeroSecreto);
    }
// Configuración inicial
asignarTextoElemento('h1', 'Juego del numero secreto!');
asignarTextoElemento('p', 'Indica un numero entre 1 y 10');
function iniciarJuego() {
    let boton = document.querySelector('#boton'); // Registrar el evento SOLO una vez
    //Cada vez que alguien haga clic en el botón, ejecuta la función verificar numero()
    boton.addEventListener('click', verificarNumero); 
    //Despues de 1 intento
    boton.disabled = true; // Deshabilita el botón después de un intento
    let reiniciar = document.querySelector('#reiniciar');
    reiniciar.disabled = false; // Habilita el botón de reinicio
}


