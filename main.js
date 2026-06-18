//1- LISTA PASAJEROS TITANIC
//¡Pasajeros a bordo!
//Tienes un listado con doce nombres de pasajeros para viajar en el Titanic. Ir mostrando los cambios en las reservas:
//- Los dos últimos se dan de baja porque les da mala espina
//- Lo que aprovechan dos nuevos pasajeros para apuntarse.
//- El segundo pasajero se pone enfermo y lo sustituyes por uno nuevo.
//- Imprimes la lista definitiva, te santiguas y les deseas buena suerte.
//+EXTRA: Probar a hacerlo de forma visual en la página (innerHTML, botones, etc).
//+EXTRA: Puedes empezar a partir de una lista ya creada, o intentar crearla añadiendo pasajeros mediante un bucle for o while, o do...while. Puedes en este segundo caso añadir pasajeros mediante un prompt dentro del bucle.

// Aquí guardamos una "foto" de la lista en cada paso, para poder mostrarla luego en pantalla
let historialPasos = [];

function mostrarPasos(titulo, listaActual) {
  console.log(titulo);
  console.log(listaActual);
  // .slice() sin argumentos copia el array completo, así no guardamos una referencia que cambie luego
  historialPasos.push({ titulo: titulo, lista: listaActual.slice() });
}

//----------------------------------------------------------------

const pasajeros = [
  "Jack",
  "Rose",
  "Caledon",
  "Molly",
  "Charles",
  "Sophia",
  "Thomas",
  "Margaret",
  "Edward",
  "Emily",
  "William",
  "Anna",
]; //Lista inicial con 12 pasajeros
mostrarPasos("Lista inicial", pasajeros);
console.log("Lista inicial");
console.log(pasajeros);
// con .pop() eliminamos el ultimo elemento de la lista
pasajeros.pop(); //Eliminamos el último pasajero (Anna)
mostrarPasos("Eliminamos a Anna", pasajeros);
pasajeros.pop(); //Eliminamos el penúltimo pasajero (William)
mostrarPasos("Eliminamos a William", pasajeros);

//y con .push() podemos añadir nuevos elementos a la lista final
pasajeros.push("John"); //Añadimos un nuevo pasajero (John)
mostrarPasos("Añadimos a John", pasajeros);

pasajeros.push("Mary"); //Añadimos otro nuevo pasajero (Mary)
mostrarPasos("Añadimos a Mary", pasajeros);

// el segundo pasajero se pone enfermo
pasajeros[1] = "David"; //Sustituimos al segundo pasajero (Rose) por uno nuevo (David)
mostrarPasos("Rose es sustituida por David", pasajeros);

console.log("Lista definitiva");
console.log(pasajeros);

console.log("Buena suerte a todos los pasajeros del Titanic! 🛳");

// Muestra cada paso guardado en historialPasos, uno debajo de otro
function mostrarHistorial() {
  let contenedor = document.getElementById("historial");
  contenedor.innerHTML = "";

  for (let i = 0; i < historialPasos.length; i++) {
    let paso = historialPasos[i];
    contenedor.innerHTML += "<h3>" + (i + 1) + ". " + paso.titulo + "</h3>";
    contenedor.innerHTML += "<ol>";
    for (let j = 0; j < paso.lista.length; j++) {
      contenedor.innerHTML += "<li>" + paso.lista[j] + "</li>";
    }
    contenedor.innerHTML += "</ol>";
  }
}

function mostrarLista() {
  // Función para mostrar la lista de pasajeros en la página
  let contenedor = document.getElementById("lista");
  contenedor.innerHTML = "";

  for (let i = 0; i < pasajeros.length; i++) {
    // Recorremos la lista de pasajeros
    contenedor.innerHTML += i + 1 + ". " + pasajeros[i] + "<br>"; // +1 para que empiece en 1 y no en 0
  }
  contenedor.innerHTML +=
    "<br>¡Buena suerte a todos los pasajeros del Titanic! 🛳 ";
}

//2- en la lista de pasajeros del Titanic, poner la opción de buscar por  nombre, y decir en qué posición está el pasajero.
// Y hacer un sorteo entre todos los pasajeros a ver quíen se salva

function buscarPasajero() {
  let nombre = document.getElementById("buscar").value.trim(); // .trim() elimina espacios accidentales al inicio y al final
  let resultado = document.getElementById("resultadoBusqueda");

  if (nombre === "") {
    resultado.innerHTML = "⚠️ Escribe un nombre para buscar.";
    return;
  }

  // Buscamos ignorando mayúsculas y minúsculas
  let posicion = -1;
  for (let i = 0; i < pasajeros.length; i++) {
    if (pasajeros[i].toLowerCase() === nombre.toLowerCase()) {
      posicion = i;
      break; // en cuanto lo encontramos, paramos de recorrer el array
    }
  }

  if (posicion !== -1) {
    resultado.innerHTML =
      "✅ " + pasajeros[posicion] + " está en la posición " + (posicion + 1);
  } else {
    resultado.innerHTML = "❌ " + nombre + " no está en la lista.";
  }
}

// Sorteo: elegir un pasajero al azar
function sorteo() {
  let indiceAleatorio = Math.floor(Math.random() * pasajeros.length); // Número aleatorio entre 0 y la longitud del array
  let ganador = pasajeros[indiceAleatorio];
  document.getElementById("resultadoSorteo").innerHTML =
    "🎉 ¡" + ganador + " se salva!";
}
