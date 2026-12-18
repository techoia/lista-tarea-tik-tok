# Lista de tareas

Una lista de tareas hecha con HTML, CSS y JavaScript, sin librerías.

- Agrega tareas con el botón o con Enter.
- Marca una tarea como hecha tocando su texto.
- Bórrala con el botón «Borrar».
- No deja agregar tareas vacías.
- Las tareas se guardan en tu navegador (`localStorage`), así que siguen ahí al recargar.

## Cómo se hizo

La primera versión salió de este prompt:

```text
Crea una lista de tareas con HTML, CSS y JavaScript, en tres archivos: index.html, estilos.css y script.js.

Debe tener:
- Un campo de texto y un botón para agregar tareas.
- Cada tarea se puede marcar como hecha (se ve tachada) y se puede borrar con un botón.
- No se pueden agregar tareas vacías.

Diseño sencillo y moderno, que se vea bien en el celular.
Usa nombres en español y comenta el código para principiantes.
```

Al revisarla, las tareas se perdían al recargar la página, porque el prompt no pedía guardarlas. Se arregló con dos líneas en `script.js`:

```js
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];   // leer al abrir
localStorage.setItem("tareas", JSON.stringify(tareas));           // guardar al cambiar
```

## Pruébala

En línea: https://techoia.github.io/lista-tarea-tik-tok/

O descarga el proyecto y abre `index.html` en tu navegador. No necesita instalar nada.

Hecho para el canal TechoIA.
