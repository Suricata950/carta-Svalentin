// Frases distintas para el botón "no" según la fase
const frasesNo = {
  1: ["No 😅", "Ya quisieras", "No, wacala", "Vamos cerrando el hocico", "No estoy lista"],
  2: ["Quieres que me enoje?", "Te lo prohibo", "Quieres un zape?", "No, no y no", "Ni loca lo abro"]
};

// Respuestas del sistema para cada fase y cada "no"
const respuestasSistemaNo = {
  1: [
    "😜 ¡Vamos, no seas tímida!",
    "😂 Eso suena a un sí disfrazado.",
    "🙃 Te haré reír hasta que digas que sí.",
    "😉 Sé que en el fondo quieres.",
    "😎 ¿Verdad que SÍ QUIERES?! Jajajaja."
  ],
  2: [
    "🎁 Pero este regalo es especial.",
    "😏 No puedes resistirte para siempre.",
    "✨ Te prometo que te va a gustar.",
    "😇 Solo quiero hacerte feliz.",
    "🤭 Qué bueno que sí lo quieres por las buenas."
  ]
};

// Mensajes del sistema al iniciar cada fase
const mensajesSistema = {
  1: "Hola, ¿quieres ser mi novia?",
  2: "Este regalo es para ti, ¿quieres abrirlo?",
  3: "Aquí está mi carta final 💌"
};

// Fase 1
const gifsInicioFase1 = [
  "assets/intro1.gif",
  "assets/intro2.gif",
  "assets/intro3.gif"
];

const gifsSiFase1 = [
  "assets/romantic.gif",
  "assets/romantic2.gif",
  "assets/romantic3.gif"
];

const gifsNoFase1 = [
  "assets/sad.gif",
  "assets/sad2.gif",
  "assets/sad3.gif",
  "assets/sad4.gif",
  "assets/sad8.gif",
];

// Fase 2
const gifsInicioFase2 = [
  "assets/regalo1.png",
  "assets/regalo2.gif",
  "assets/regalo3.gif"
];

const gifsNoFase2 = [
  "assets/sad7.gif",
  "assets/sad5.gif",
  "assets/sad6.gif",
  "assets/sad9.gif"
];

function obtenerGifAleatorio(lista) {
  if (lista.length === 0) return null;
  const indice = Math.floor(Math.random() * lista.length);
  const gif = lista[indice];
  lista.splice(indice, 1); // elimina para no repetir
  return gif;
}

function mostrarGif(contenedorId, lista) {
  const gif = obtenerGifAleatorio(lista);
  if (!gif) return;
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = `<img src="${gif}" alt="gif" />`;
}



let faseActual = 1;
let contadorNo = 0;

// Función para agregar mensajes al chat
function agregarMensaje(chatId, texto, tipo) {
  const chat = document.getElementById(chatId);
  const mensaje = document.createElement("div");
  mensaje.textContent = texto;
  mensaje.className = tipo === "sistema" ? "mensaje-sistema" : "mensaje-usuario";
  chat.appendChild(mensaje);
  chat.scrollTop = chat.scrollHeight; // auto-scroll
}


// Manejo del botón NO
function manejarBotonNo(idNo, idSi, chatId) {
  mostrarGif("imagenes1", gifsNoFase1);
  const btnNo = document.getElementById(idNo);
  const btnSi = document.getElementById(idSi);

  const frases = frasesNo[faseActual];
  const respuestas = respuestasSistemaNo[faseActual];

  // Texto actual del botón "no"
  const textoNo = btnNo.textContent;

  // btnNo.textContent = textoNo;

  // Mostrar en el chat lo que dice el botón
  agregarMensaje(chatId, textoNo, "usuario");

  // Respuesta humorística del sistema
  const respuesta = respuestas[contadorNo % respuestas.length];
  agregarMensaje(chatId, respuesta, "sistema");

  // Cambiar texto del botón "no" para la siguiente vez
  btnNo.textContent = frases[contadorNo % frases.length];

  // Movimiento aleatorio
  btnNo.style.position = "absolute";
  btnNo.style.top = Math.random() * 200 + "px";
  btnNo.style.left = Math.random() * 200 + "px";

  // Agrandar botón sí
  btnSi.style.transform = `scale(${1 + contadorNo * 0.2})`;

  contadorNo++;

  // Ocultar "no" después de usar todas las frases
  if (contadorNo >= frases.length) {
    btnNo.style.display = "none";
  }
}


// Manejo del botón SI
function manejarBotonSi(chatId) {
  if (faseActual === 1) {
    // Usuario dice sí en fase 1
    mostrarGif("imagenes1", gifsSiFase1);
    agregarMensaje(chatId, "¡Sí! 💖", "usuario");
    // Mostrar frase especial y pasar a fase 2
    document.getElementById("mensajeSiFase1").textContent = "🥰 ¡Me haces muy feliz!";
    iniciarFase(2);
  } else if (faseActual === 2) {
    // Usuario dice sí en fase 2 → mostrar carta
    agregarMensaje("chat2", "¡Sí, quiero verla! 🎁", "usuario");
    iniciarFase(3);
    // 🔥 IMPORTANTE
    setTimeout(() => {
        mostrarSobre();
    }, 50);
  }
}

let chat2Visible = false; // nuevo estado para controlar si ya se mostró el chat de fase 2

// Función para iniciar una fase
function iniciarFase(fase) {
    faseActual = fase;
    contadorNo = 0;

// Mostrar/ocultar fases
    document.getElementById("fase1").style.display = (fase === 1) ? "block" : "none";
    document.getElementById("fase2").style.display = (fase === 2) ? "block" : "none";
    document.getElementById("fase3").style.display = (fase === 3) ? "" : "none";

    // Reiniciar botones de la fase actual
    // Reiniciar botones de la fase actual
    const btnNo = document.getElementById(fase === 1 ? "btn-no" : "btn-no2");
    const btnSi = document.getElementById(fase === 1 ? "btn-si" : "btn-si2");
    btnNo.style.display = "inline-block";
    btnNo.textContent = "No";
    btnSi.style.transform = "scale(1)";

    // Mostrar mensaje del sistema en el chat SOLO en fase 1
    if (fase === 1) {
      mostrarGif("imagenes1", gifsInicioFase1);
      agregarMensaje("chat1", mensajesSistema[1], "sistema");
    }

    // Resetear estado del chat de fase 2
    if (fase === 2) {
      mostrarGif("imagenes2", gifsInicioFase2);
        chat2Visible = false;
        const chat2 = document.getElementById("chat2");
        chat2.style.display = "none";
        chat2.innerHTML = ""; // limpiar mensajes previos
        // Agregar mensaje inicial del sistema SOLO aquí
        agregarMensaje("chat2", mensajesSistema[2], "sistema");
    }
}

// Botón NO en fase 2
document.getElementById("btn-no2").addEventListener("click", () => {
  mostrarGif("imagenes2", gifsNoFase2);
  if (!chat2Visible) {
    // Primera vez que se pulsa "no" → mostrar chat ya con mensaje inicial
    document.getElementById("chat2").style.display = "block";
    // Además, mostrar el "no" del usuario y la respuesta del sistema
    manejarBotonNo("btn-no2", "btn-si2", "chat2");
    chat2Visible = true;
  } else {
    // A partir de la segunda vez → usar la lógica normal
    manejarBotonNo("btn-no2", "btn-si2", "chat2");
  }
});

// Botón sí en fase 2
document.getElementById("btn-si2").addEventListener("click", () => manejarBotonSi("chat2"));

// Eventos de los botones
document.getElementById("btn-no").addEventListener("click", () => manejarBotonNo("btn-no", "btn-si", "chat1"));
document.getElementById("btn-si").addEventListener("click", () => manejarBotonSi("chat1"));

// document.getElementById("btn-no2").addEventListener("click", () => manejarBotonNo("btn-no2", "btn-si2", "chat2"));
document.getElementById("btn-si2").addEventListener("click", () => manejarBotonSi("chat2"));

// Iniciar en fase 1 con mensaje automático
iniciarFase(1);




