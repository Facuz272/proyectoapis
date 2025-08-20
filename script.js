// Selección del botón y del body
let toggleButton = document.getElementById('toggleMode');
let body = document.body;

// Función para alternar entre modo oscuro y claro
/**
 * La función cambiarModo alterna entre los modos "oscuro" y "claro" de la página.
 * - Si el body contiene la clase 'dark-mode', la elimina y cambia el texto del botón a "Oscuro🌙".
 * - Si el body no contiene la clase 'dark-mode', la agrega y cambia el texto del botón a "Claro☀️".
 * 
 * Esto permite al usuario cambiar el tema visual de la página de manera interactiva.
 */
function cambiarModo() {
  if (body.classList.contains('dark-mode')) {
    body.classList.remove('dark-mode');
    toggleButton.textContent = 'Oscuro🌙';
  } else {
    body.classList.add('dark-mode');
    toggleButton.textContent = 'Claro☀️';
  }
}

// Agregar evento al botón
toggleButton.addEventListener('click', cambiarModo);

// --- Lógica para obtener y mostrar usuarios desde una API ---
// URL de la API de ejemplo
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Función asíncrona para obtener los datos de la API
async function obtenerUsuarios() {
  try {
    const respuesta = await fetch(API_URL);
    const usuarios = await respuesta.json();
    mostrarUsuariosEnTabla(usuarios);
  } catch (error) {
    console.error('Error al obtener los usuarios:', error);
  }
}

// Función para crear y mostrar la tabla en el HTML
function mostrarUsuariosEnTabla(usuarios) {
  // Buscar o crear el contenedor para la tabla
  let contenedor = document.getElementById('tablaUsuarios');
  if (!contenedor) {
    contenedor = document.createElement('div');
    contenedor.id = 'tablaUsuarios';
    document.body.appendChild(contenedor);
  }
  // Crear la tabla
  let tabla = '<table border="1" style="margin: 30px auto; border-collapse: collapse;">';
  tabla += '<tr><th>ID</th><th>Nombre</th><th>Email</th><th>Ciudad</th></tr>';
  usuarios.forEach(usuario => {
    tabla += `<tr><td>${usuario.id}</td><td>${usuario.name}</td><td>${usuario.email}</td><td>${usuario.address.city}</td></tr>`;
  });
  tabla += '</table>';
  contenedor.innerHTML = tabla;
}

// Llamar a la función para obtener y mostrar los usuarios al cargar la página
window.addEventListener('DOMContentLoaded', obtenerUsuarios);
