import { ejecutar as mate } from "./matematicas.js";

const chat = document.getElementById("chat");
const entrada = document.getElementById("entrada");
const personalidad = document.getElementById("personalidad");

let memoria = {
  conocimientos: {
    "inteligencia artificial": "Rama de la informática que simula inteligencia humana",
    "javascript": "Lenguaje de programación para la web"
  }
};

function agregar(texto, clase) {
  const d = document.createElement("div");
  d.className = clase;
  d.textContent = texto;
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
}

async function enviar() {
  const texto = entrada.value.toLowerCase().trim();
  if (!texto) return;

  agregar("Tú: " + texto, "usuario");

  let respuesta =
    mate(texto) ||
    aprender(texto) ||
    memoria.conocimientos[texto] ||
    "No tengo información.";

  if (personalidad.value === "villano") {
    respuesta = "😈 " + respuesta.toUpperCase();
  }

  agregar("ULTRON: " + respuesta, "ultron");
  entrada.value = "";
}

function aprender(t) {
  if (t.includes(" es ")) {
    const [c, d] = t.split(" es ");
    memoria.conocimientos[c] = d;
    return `Aprendido: ${c}`;
  }
}

entrada.addEventListener("keypress", e => {
  if (e.key === "Enter") enviar();
});

agregar("ULTRON en línea.", "ultron");
