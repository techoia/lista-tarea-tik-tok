// Aquí guardamos todas las tareas (un arreglo de objetos).
// Al abrir la página, leemos las que quedaron guardadas en el navegador.
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

// Buscamos los elementos de la página
const formulario = document.querySelector("#formulario");
const campo = document.querySelector("#campo");
const lista = document.querySelector("#lista");

// Dibuja todas las tareas en la página
function mostrarTareas() {
  // Guardamos las tareas en el navegador cada vez que cambian
  localStorage.setItem("tareas", JSON.stringify(tareas));

  lista.innerHTML = ""; // vaciamos la lista antes de dibujarla

  for (let i = 0; i < tareas.length; i++) {
    const tarea = tareas[i];

    // Creamos el elemento de la tarea
    const item = document.createElement("li");
    item.className = "tarea";
    if (tarea.hecha) {
      item.classList.add("hecha");
    }

    // Texto de la tarea: al hacer clic se marca como hecha
    const texto = document.createElement("span");
    texto.textContent = tarea.texto;
    texto.addEventListener("click", function () {
      tareas[i].hecha = !tareas[i].hecha;
      mostrarTareas();
    });

    // Botón para borrar la tarea
    const borrar = document.createElement("button");
    borrar.className = "borrar";
    borrar.textContent = "Borrar";
    borrar.addEventListener("click", function () {
      tareas.splice(i, 1); // quita 1 elemento en la posición i
      mostrarTareas();
    });

    item.appendChild(texto);
    item.appendChild(borrar);
    lista.appendChild(item);
  }
}

// Agrega una tarea nueva
function agregarTarea(evento) {
  evento.preventDefault(); // evita que la página se recargue

  const texto = campo.value.trim(); // quitamos espacios al inicio y al final

  // No se pueden agregar tareas vacías
  if (texto === "") {
    return;
  }

  tareas.push({ texto: texto, hecha: false });
  campo.value = "";
  mostrarTareas();
}

formulario.addEventListener("submit", agregarTarea);

// Al abrir la página, dibujamos las tareas guardadas
mostrarTareas();
