const cajita = document.getElementById('cajita');

const tarjeta = document.createElement('div');
tarjeta.className = "tarjeta-usuario";

const foto = document.createElement('img');
foto.alt = "Foto de usuario";
foto.className = "usuario-foto";

const nombre = document.createElement('h2');
nombre.className = "usuario-nombre";

const correo = document.createElement('p');
correo.className = "usuario-correo";

const pais = document.createElement('p');
pais.className = "usuario-pais";

const boton = document.createElement('button');
boton.innerText = "Nuevo Usuario";
boton.className = "boton-actualizar";

tarjeta.appendChild(foto);
tarjeta.appendChild(nombre);
tarjeta.appendChild(correo);
tarjeta.appendChild(pais);
cajita.appendChild(tarjeta);
cajita.appendChild(boton);

async function obtenerUsuario() {
    const url = 'https://randomuser.me/api/';
    try {

        nombre.innerText = "Cargando...";
        const respuesta = await fetch(url);
        const datos = await respuesta.json();
        const usuario = datos.results[0];

        console.log("Datos del usuario de la API:", usuario);
        

        const urlFoto = usuario.picture.large;
        const nombreCompleto = `${usuario.name.first} ${usuario.name.last}`;
        const email = usuario.email;
        const nombrePais = usuario.location.country;

        foto.src = urlFoto;
        nombre.innertext = nombreCompleto;
        correo.innerHTML = `<strong>Email:</strong> ${email}`;
        pais.innerHTML = `<strong>País:</strong> ${nombrePais}`;

    } catch (error) {
        console.error("Error al obtener el usuario:", error);
        nombre.innerText = "Error al cargar los datos";

    }
}

window.addEventListener('DOMContentLoaded', obtenerUsuario);

boton.addEventListener('click', obtenerUsuario);
console.log("Archivo API.js cargado correctamente");