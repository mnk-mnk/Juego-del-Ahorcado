"user strict";


const palabraOculta = "JAVASCRIPT";

// Muñeco
const cabeza = document.querySelector('#cabeza');
const cuerpo = document.querySelector('#cuerpo');
const brazoIzq = document.querySelector('#brazo-izq');
const brazoDere = document.querySelector('#brazo-der');
const piernaIzq = document.querySelector('#pierna-izq');
const piernaDere = document.querySelector('#pierna-der');

const todasLetras = document.querySelectorAll('.teclado button');

const actualizarErrores = document.querySelector('#errores');

const botonReiniciar = document.querySelector('#reiniciar');
const letrasUsadas = document.querySelector('#usadas');

const mensajePantalla = document.querySelector('#mensaje-pantalla');


// --- NUEVO: Contenedor para mostrar la palabra en la pantalla ---
// Asegúrate de que en tu HTML exista un elemento con id="palabra-contenedor" o similar
//const palabraContenedor = document.querySelector('#palabra-contenedor') || document.querySelector('.palabra') || document.body;
const contenedoresLetras = document.querySelectorAll('#palabra .letra');

let numeroFallosUsuario = 0;
let letrasElegidas = [];
//const letraAcertada = [];
const letraFallada = [];

//configuramos para que el juego termine cuando hayan 6 fallos

let juegoActivo = true;

function fijarPalabraPantalla() {
    // Recorremos las 10 cajitas del HTML
    contenedoresLetras.forEach((caja, index) => {
        const letraCorrecta = palabraOculta[index];

        // Si el usuario ya eligió esa letra, la pintamos. Si no, la dejamos vacía.
        if (letrasElegidas.includes(letraCorrecta)) {
            caja.textContent = letraCorrecta;
        } else {
            caja.textContent = ""; // Vacío (tus estilos CSS se encargarán de mostrar la línea inferior o recuadro)
        }
    });
}

// Inicializamos la palabra con guiones al cargar la página
fijarPalabraPantalla();



//coonfiguracion de turnos

todasLetras.forEach(boton => {
    boton.addEventListener('click', () => {
        if (!juegoActivo) return;

        const letraElegida = boton.textContent;
        //evitar letra repetida
        if (letrasElegidas.includes(letraElegida)) {
            //alert("La letra " + letraElegida + " ya ha sido usada.");
            mensajePantalla.textContent = "La letra " + letraElegida + " ya ha sido usada.";
            return;
        }
        jugar(letraElegida);
    });

});


function jugar(letraElegida) {
    //condicionamos para que el juego termine a los 6 fallos
    if (!juegoActivo) return;
    letrasElegidas.push(letraElegida); // Guardamos la letra en el historial general

    // Muestra en pantalla SOLO la última letra usada sin alterar su formato
    if (letrasUsadas) {
        letrasUsadas.textContent = letraElegida;
    }
    console.log("Letras usadas: " + letraElegida);//Muestra en consola todas las letras elegidas

    if (!palabraOculta.includes(letraElegida)) {
        numeroFallosUsuario++;

        if (numeroFallosUsuario === 1 && cabeza) cabeza.classList.remove('oculto');
        if (numeroFallosUsuario === 2 && cuerpo) cuerpo.classList.remove('oculto');
        if (numeroFallosUsuario === 3 && brazoDere) brazoDere.classList.remove('oculto');
        if (numeroFallosUsuario === 4 && brazoIzq) brazoIzq.classList.remove('oculto');
        if (numeroFallosUsuario === 5 && piernaDere) piernaDere.classList.remove('oculto');
        if (numeroFallosUsuario === 6 && piernaIzq) piernaIzq.classList.remove('oculto');


    } else {

        fijarPalabraPantalla();
    }

    if (actualizarErrores) {
        actualizarErrores.textContent = numeroFallosUsuario;

    }

    const haGanado = palabraOculta.split('').every(letra => letrasElegidas.includes(letra));
    
    if (haGanado) {
        juegoActivo = false;
        if (mensajePantalla) mensajePantalla.textContent = "¡Ganaste! Has adivinado la palabra.";
    } else if (numeroFallosUsuario === 6) {
        juegoActivo = false;
        if (mensajePantalla) mensajePantalla.textContent = "¡Fin del juego! Has alcanzado el máximo de 6 intentos.";
    }
}

if (botonReiniciar) {
    botonReiniciar.addEventListener('click', () => {
        numeroFallosUsuario = 0;
        letrasElegidas = [];
        juegoActivo = true;

        if (actualizarErrores) actualizarErrores.textContent = 0;
        if (letrasUsadas) letrasUsadas.textContent = "-";
        if (mensajePantalla) mensajePantalla.textContent = "";


        // ocultar piezas del muñeco
        if (cabeza) cabeza.classList.add('oculto');
        if (cuerpo) cuerpo.classList.add('oculto');
        if (brazoDere) brazoDere.classList.add('oculto');
        if (brazoIzq) brazoIzq.classList.add('oculto');
        if (piernaDere) piernaDere.classList.add('oculto');
        if (piernaIzq) piernaIzq.classList.add('oculto');

    });

};























