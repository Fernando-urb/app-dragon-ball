/*
 * JUEGO: GOLPEA AL TOPO
 *
 * Objetivo: Crear un juego donde el jugador debe golpear topos que aparecen
 * aleatoriamente en diferentes agujeros para conseguir puntos.
 *
 * Pasos a seguir:
 * 1. Obtener todos los elementos necesarios del HTML
 * 2. Configurar los sonidos del juego
 * 3. Establecer variables principales del juego (tiempo y puntaje)
 * 4. Crear las funciones básicas del juego:
 *    - Iniciar juego
 *    - Mostrar y ocultar topos
 *    - Contar puntos
 *    - Terminar juego
 */

// elementos html
const hoyos = document.querySelectorAll(".item");
const contenedorJuego = document.querySelector(".container");
const btnIniciar = document.getElementById("start-game");
const btnReiniciar = document.getElementById("restart-game");
const mostrarTiempo = document.getElementById("time-count");
const mostrarPuntos = document.getElementById("score-count");
const btnHighScore = document.getElementById("high-scores");

// sonidos

const sonidoGolpe = new Audio("../sound/golpe.mp3");
const musicaFondo = new Audio("../sound/musica.mp3");
musicaFondo.loop = true;
musicaFondo.volume = 0.5;

//variables

let tiempo = 20;
let puntuacion = 0;
let temporizador; 
let aparicionTopos;
const STORAGE_KEY = "high-scores";





function iniciarJuegoConDificultad() {
  tiempo = 20;
  puntuacion = 0;
  mostrarTiempo.textContent = tiempo;
  mostrarPuntos.textContent = puntuacion;

  //ocultar botones durante el juego
  btnIniciar.style.display = "none";
  btnReiniciar.style.display = "none";

  //iniciar musica
  musicaFondo.play();

  //iniciar cuenta regresiva
  temporizador = setInterval(() => {
    tiempo--;
    mostrarTiempo.textContent = tiempo;
    if (tiempo <= 0) {
      terminarJuego();
    }
  }, 1000);

  //comienza a mostar topo
  aparicionTopos = setInterval(mostrarSaiyan, 800);
  }
  

function mostrarSaiyan() {
  //si  el juego termino
  if (tiempo <= 0) {
    return; // cortar ejecucion
  }
  // selecionar hoyo aleatorio

  const posicionAleatorio = Math.floor(Math.random() * hoyos.length);
  const topo = hoyos[posicionAleatorio].querySelector(".saiyan");

  //mstrar el topo

  topo.classList.add("saiyan-appear");

  // ocultar el topo despues de 1seg

  setTimeout(() => {
    topo.classList.remove("saiyan-appear");
  }, 2000);
}

function terminarJuego() {

  clearInterval(aparicionTopos);
  clearInterval(temporizador);
  musicaFondo.pause();
  musicaFondo.currentTime = 0; //reiniciar musica
 

  /// quiere guardar el score

  Swal.fire({
    title: "Juego terminado",
    text: `conseguiste ${puntuacion}!! quieres guardar tu record ?`,
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Guardar",
    cancelButtonText: "No guardar",
  }).then((result) => { // entonces cuando obtenga el resultado 
    if (result.isConfirmed) {
      Swal.fire({
        title: "ingresa tu nombre ",
        input: "text",
        inputPlaceholder: "ingresa tu nombre",
        showCancelButton: true,
        inputValidator: (value) => {
          if (!value) {
            return "ingresa tu nombre";
          }
        }
      }).then((result) => { //then es iguala entonces
        if (result.isConfirmed) {
          guardarRecord(result.value, puntuacion);
          Swal.fire("tu record ah sido guardado ")
        }
      });
    }
    btnReiniciar.style.display = "block";
  })
}

function guardarRecord(nombre, puntuacion) {
  const score = obtenerRecord();
  score.push({ nombre, puntuacion, fecha: new Date().toLocaleDateString() });
  score.sort((a, b) => b.puntuacion - a.puntuacion); // sort ordenar de mayor a menor
  localStorage.setItem(STORAGE_KEY, JSON.stringify(score));

}

function obtenerRecord() {
  const recordGuardado = localStorage.getItem(STORAGE_KEY); // traer de la clave y convertir en un objeto
  return recordGuardado ? JSON.parse(recordGuardado) : [];
}

function mostrarRecord() {
  const scores = obtenerRecord();

  const scoresList = scores.map((score, index) => {
    return `${index + 1}. ${score.nombre}: ${score.puntuacion} pts\n    (${score.fecha})`;
  }).join("\n\n");
  Swal.fire({
    title: 'High Scores 🏆',
    html: `<pre style="text-align: left; font-family: inherit;">${scoresList || 'No hay records guardados'}</pre>`,
    icon: 'info',
    confirmButtonText: 'Cerrar',
    customClass: {
      popup: 'score-popup',
      content: 'score-content'
    }
  });

}


// Evento para cuando se hace click en el botón de iniciar
btnIniciar.addEventListener("click", iniciarJuegoConDificultad);

btnHighScore.addEventListener("click", mostrarRecord);

// Evento para cuando se hace click en el botón de reiniciar
btnReiniciar.addEventListener("click", () => {
  btnIniciar.style.display = "block";
  btnReiniciar.style.display = "none";

});

// Evento para cuando se hace click en el topo

contenedorJuego.addEventListener("click", (e) => {
  if (e.target.classList.contains("saiyan-clicked")) {
    //sumar puntos 
    puntuacion++;
    mostrarPuntos.textContent = puntuacion;
    // reproducir sonido de golpe
    sonidoGolpe.currentTime = 0;
    sonidoGolpe.play();

    // mostrar imagen de golpe en lugar de texto
    const arbusto = e.target.parentElement.previousElementSibling;
    const imagenGolpe = document.createElement("img");

    imagenGolpe.src = "../img/poder.png"; // Cambia por la imagen que quieras
    imagenGolpe.className = "saiyan-image";
    imagenGolpe.style.position = "absolute";
    imagenGolpe.style.top = "0%";
    imagenGolpe.style.left = "60%";
    imagenGolpe.style.transform = "translate(-50%, -50%) rotate(-90deg)";
    imagenGolpe.style.width = "100px";
    imagenGolpe.style.height = "100px";
    imagenGolpe.style.zIndex = "100";

    arbusto.appendChild(imagenGolpe);

    // remover la imagen después de 400ms
    setTimeout(() => imagenGolpe.remove(), 400);
  }
})



  