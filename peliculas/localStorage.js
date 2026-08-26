// ===== USUARIOS DE PRUEBA =====
const usuariosPrueba = [
    { usuario: "admin", password: "admin123", nombre: "Administrador", email: "admin@cineflix.com" },
    { usuario: "usuario", password: "1234", nombre: "Usuario Demo", email: "usuario@cineflix.com" },
    { usuario: "demo", password: "demo", nombre: "Demo", email: "demo@cineflix.com" }
];
 
// ===== PELÍCULAS INICIALES =====
const peliculasIniciales = [
    {
        id: 1,
        titulo: "Inception",
        genero: "Ciencia Ficción",
        director: "Christopher Nolan",
        anio: 2010,
        calificacion: 8.8,
        descripcion: "Un ladrón que roba secretos corporativos a través del uso de tecnología de sueños compartidos.",
        imagen: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"
    },
    {
        id: 2,
        titulo: "El Padrino",
        genero: "Drama",
        director: "Francis Ford Coppola",
        anio: 1972,
        calificacion: 9.2,
        descripcion: "El patriarca envejecido de una dinastía del crimen organizado transfiere el control a su hijo reacio.",
        imagen: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"
    },
    {
        id: 3,
        titulo: "Interestelar",
        genero: "Ciencia Ficción",
        director: "Christopher Nolan",
        anio: 2014,
        calificacion: 8.6,
        descripcion: "Un equipo de exploradores viaja a través de un agujero de gusano en el espacio.",
        imagen: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        id: 4,
        titulo: "Como Entrenar a tu Dragón",
        genero: "Aventura",
        director: "Dean DeBlois",
        anio: 2010,
        calificacion: 8.1,
        descripcion: "Un joven vikingo se convierte en amigo de un dragón que había sido entrenado para matar.",
        imagen: "https://image.tmdb.org/t/p/w500/xX5jTvgQtStesyPULgAiiTjmZgO.jpg"
    },
    {
        id: 5,
        titulo: "La La Land",
        genero: "Drama",
        director: "Damien Chazelle",
        anio: 2016,
        calificacion: 8.0,
        descripcion: "Un pianista de jazz y una aspirante a actriz se enamoran mientras persiguen sus sueños en Los Ángeles.",
        imagen: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg"
    },
    {
        id: 6,
        titulo: "El Conjuro",
        genero: "Terror",
        director: "James Wan",
        anio: 2013,
        calificacion: 7.5,
        descripcion: "Investigadores paranormales ayudan a una familia aterrorizada por una presencia oscura en su granja.",
        imagen: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg"
    },
    {
        id: 7,
        titulo: "Superbad",
        genero: "Comedia",
        director: "Greg Mottola",
        anio: 2007,
        calificacion: 7.6,
        descripcion: "Dos amigos inseparables enfrentan su último verano de secundaria intentando comprar alcohol para una fiesta.",
        imagen: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg"
    },
    {
        id: 8,
        titulo: "Mad Max: Fury Road",
        genero: "Acción",
        director: "George Miller",
        anio: 2015,
        calificacion: 8.1,
        descripcion: "En un mundo post-apocalíptico, Max se une a una rebelde para huir de un tirano y su ejército.",
        imagen: "https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg"
    }
];
 
// ===== VARIABLES GLOBALES =====
let peliculasGlobales = [];
let usuarioActual = null;
let peliculaEditando = null;
 
/* ============================================================
   FUNCIONES DE LOCALSTORAGE
   ============================================================ */
 
// Inicializa el localStorage con datos por defecto si no existen
function inicializarLocalStorage() {
    if (!localStorage.getItem("peliculas")) {
        localStorage.setItem("peliculas", JSON.stringify(peliculasIniciales));
    }
    if (!localStorage.getItem("usuarios")) {
        localStorage.setItem("usuarios", JSON.stringify(usuariosPrueba));
    }
}
 
// Obtener películas desde localStorage
function obtenerPeliculas() {
    return JSON.parse(localStorage.getItem("peliculas")) || [];
}
 
// Guardar películas en localStorage
function guardarPeliculas(peliculas) {
    localStorage.setItem("peliculas", JSON.stringify(peliculas));
}
 
// Obtener usuarios desde localStorage
function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem("usuarios")) || [];
}
 
// Guardar usuarios en localStorage
function guardarUsuarios(usuarios) {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}
 
// Guardar sesión del usuario actual
function guardarSesion(usuario) {
    localStorage.setItem("usuarioActual", JSON.stringify(usuario));
}
 
// Obtener sesión activa
function obtenerSesion() {
    return JSON.parse(localStorage.getItem("usuarioActual"));
}
 
// Cerrar sesión
function cerrarSesion() {
    localStorage.removeItem("usuarioActual");
}
 
/* ============================================================
   AUTENTICACIÓN
   ============================================================ */
 
// Mostrar sección de login
function mostrarLogin() {
    document.getElementById("loginSection").style.display = "flex";
    document.getElementById("mainContent").style.display = "none";
    document.getElementById("btnLogin").style.display = "inline-block";
    document.getElementById("btnAgregar").style.display = "none";
    document.getElementById("btnLogout").style.display = "none";
}
 
// Mostrar contenido principal (usuario logueado)
function mostrarMainContent() {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    document.getElementById("btnLogin").style.display = "none";
    document.getElementById("btnLogout").style.display = "inline-block";
 
    // Solo el usuario "admin" puede ver el botón de Agregar Película
    const esAdmin = usuarioActual && usuarioActual.usuario === "admin";
    document.getElementById("btnAgregar").style.display = esAdmin ? "inline-block" : "none";
}
 
// Evento submit del formulario de login
document.getElementById("formLogin").addEventListener("submit", function (e) {
    e.preventDefault();
 
    const usuarioInput = document.getElementById("inputUser").value.trim();
    const passwordInput = document.getElementById("inputPassword").value.trim();
 
    const usuarios = obtenerUsuarios();
 
    const usuarioEncontrado = usuarios.find(
        (u) => u.usuario === usuarioInput && u.password === passwordInput
    );
 
    if (usuarioEncontrado) {
        usuarioActual = usuarioEncontrado;
        guardarSesion(usuarioEncontrado);
        mostrarMainContent();
        document.getElementById("formLogin").reset();
        peliculasGlobales = obtenerPeliculas();
        renderizarSlider();
        renderizarGrid(peliculasGlobales);
    } else {
        alert("Usuario o contraseña incorrectos");
    }
});
 
// Evento submit del formulario de registro
document.getElementById("formRegistro").addEventListener("submit", function (e) {
    e.preventDefault();
 
    const nombre = document.getElementById("inputNombre").value.trim();
    const email = document.getElementById("inputEmail").value.trim();
    const usuario = document.getElementById("inputUserReg").value.trim();
    const password = document.getElementById("inputPasswordReg").value.trim();
    const confirmPassword = document.getElementById("inputConfirmPassword").value.trim();
 
    // Validaciones
    if (usuario.length < 4) {
        alert("El usuario debe tener mínimo 4 caracteres");
        return;
    }
 
    if (password.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres");
        return;
    }
 
    if (password !== confirmPassword) {
        alert("Las contraseñas no coinciden");
        return;
    }
 
    const usuarios = obtenerUsuarios();
 
    const existeUsuario = usuarios.find((u) => u.usuario === usuario);
    if (existeUsuario) {
        alert("Ese nombre de usuario ya existe");
        return;
    }
 
    const nuevoUsuario = { usuario, password, nombre, email };
    usuarios.push(nuevoUsuario);
    guardarUsuarios(usuarios);
 
    alert("Cuenta creada con éxito, ahora inicia sesión");
    document.getElementById("formRegistro").reset();
 
    // Volver al tab de login
    document.getElementById("login-tab").click();
});
 
// Link para volver al login desde el registro
document.getElementById("linkLogin").addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("login-tab").click();
});
 
// Botón login del navbar (por si el usuario cerró sesión y quiere volver a entrar)
document.getElementById("btnLogin").addEventListener("click", function () {
    mostrarLogin();
});
 
// Botón logout
document.getElementById("btnLogout").addEventListener("click", function () {
    usuarioActual = null;
    cerrarSesion();
    mostrarLogin();
});
 
/* ============================================================
   CRUD DE PELÍCULAS
   ============================================================ */
 
// Botón para abrir el modal en modo "Agregar"
document.getElementById("btnAgregar").addEventListener("click", function () {
    peliculaEditando = null;
    document.getElementById("modalTitulo").textContent = "Agregar Película";
    document.getElementById("formPelicula").reset();
});
 
// Guardar película (agregar o editar)
document.getElementById("btnGuardarPelicula").addEventListener("click", function () {
    const titulo = document.getElementById("inputTitulo").value.trim();
    const genero = document.getElementById("inputGenero").value;
    const director = document.getElementById("inputDirector").value.trim();
    const anio = document.getElementById("inputAno").value;
    const calificacion = document.getElementById("inputCalificacion").value;
    const descripcion = document.getElementById("inputDescripcion").value.trim();
    const imagen = document.getElementById("inputImagen").value.trim();
 
    if (!titulo || !genero || !director || !anio || !calificacion || !descripcion || !imagen) {
        alert("Por favor completa todos los campos");
        return;
    }
 
    const peliculas = obtenerPeliculas();
 
    if (peliculaEditando) {
        // Actualizar película existente
        const index = peliculas.findIndex((p) => p.id === peliculaEditando);
        peliculas[index] = {
            id: peliculaEditando,
            titulo,
            genero,
            director,
            anio: Number(anio),
            calificacion: Number(calificacion),
            descripcion,
            imagen
        };
    } else {
        // Crear nueva película
        const nuevaPelicula = {
            id: Date.now(),
            titulo,
            genero,
            director,
            anio: Number(anio),
            calificacion: Number(calificacion),
            descripcion,
            imagen
        };
        peliculas.push(nuevaPelicula);
    }
 
    guardarPeliculas(peliculas);
    peliculasGlobales = obtenerPeliculas();
 
    renderizarSlider();
    renderizarGrid(peliculasGlobales);
 
    // Cerrar modal
    const modal = bootstrap.Modal.getInstance(document.getElementById("modalPelicula"));
    modal.hide();
 
    document.getElementById("formPelicula").reset();
    peliculaEditando = null;
});
 
// Editar película
function editarPelicula(id) {
    const peliculas = obtenerPeliculas();
    const pelicula = peliculas.find((p) => p.id === id);
 
    if (!pelicula) return;
 
    peliculaEditando = id;
 
    document.getElementById("modalTitulo").textContent = "Editar Película";
    document.getElementById("inputTitulo").value = pelicula.titulo;
    document.getElementById("inputGenero").value = pelicula.genero;
    document.getElementById("inputDirector").value = pelicula.director;
    document.getElementById("inputAno").value = pelicula.anio;
    document.getElementById("inputCalificacion").value = pelicula.calificacion;
    document.getElementById("inputDescripcion").value = pelicula.descripcion;
    document.getElementById("inputImagen").value = pelicula.imagen;
 
    const modal = new bootstrap.Modal(document.getElementById("modalPelicula"));
    modal.show();
}
 
// Eliminar película
function eliminarPelicula(id) {
    const confirmacion = confirm("¿Está seguro que desea eliminar esta película?");
 
    if (!confirmacion) return;
 
    let peliculas = obtenerPeliculas();
    peliculas = peliculas.filter((p) => p.id !== id);
 
    guardarPeliculas(peliculas);
    peliculasGlobales = obtenerPeliculas();
 
    renderizarSlider();
    renderizarGrid(peliculasGlobales);
}
 
// Ver detalles de una película
function verDetalles(id) {
    const peliculas = obtenerPeliculas();
    const pelicula = peliculas.find((p) => p.id === id);
 
    if (!pelicula) return;
 
    document.getElementById("detallesTitulo").textContent = pelicula.titulo;
    document.getElementById("detallesImagen").src = pelicula.imagen;
    document.getElementById("detallesGenero").textContent = pelicula.genero;
    document.getElementById("detallesDirector").textContent = pelicula.director;
    document.getElementById("detallesAno").textContent = pelicula.anio;
    document.getElementById("detallesCalificacion").textContent = pelicula.calificacion;
    document.getElementById("detallesDescripcion").textContent = pelicula.descripcion;
 
    const modal = new bootstrap.Modal(document.getElementById("modalDetalles"));
    modal.show();
}
 
/* ============================================================
   RENDERIZADO DEL SLIDER / CARRUSEL
   ============================================================ */
 
// Función para renderizar el slider o carrusel
function renderizarSlider() {
    // Obtener el carrusel
    const carrusel = document.querySelector("#carouselMovies");
 
    // Por el momento el html va a estar vacío
    carrusel.innerHTML = "";
 
    // Mostrar películas recientes
    const recientes = peliculasGlobales.slice(0, 5);
 
    recientes.forEach((p) => {
        const card = document.createElement("div");
        card.className = "slider-movie-card";
 
        card.innerHTML = `
            <img src="${p.imagen}" alt="${p.titulo}">
            <div class="slider-movie-info">
                <h6>${p.titulo}</h6>
                <span>${p.genero} - ${p.anio}</span>
            </div>
        `;
 
        card.addEventListener("click", () => verDetalles(p.id));
 
        carrusel.appendChild(card);
    });
}
 
// Función para mover el carrusel a la izquierda o a la derecha
function scrollSlider(direccion) {
    const carrusel = document.querySelector("#carouselMovies");
    const scrollCantidad = 220; // píxeles a desplazar por click
 
    carrusel.scrollLeft += scrollCantidad * direccion;
}
 
/* ============================================================
   RENDERIZADO DEL GRID DE PELÍCULAS
   ============================================================ */
 
function renderizarGrid(lista) {
    const gridPeliculas = document.querySelector("#gridPeliculas");
    const sinResultados = document.getElementById("sinResultados");
 
    gridPeliculas.innerHTML = "";
 
    if (lista.length === 0) {
        sinResultados.style.display = "block";
        return;
    } else {
        sinResultados.style.display = "none";
    }
 
    // Solo el usuario "admin" puede ver los botones de Editar y Eliminar
    const esAdmin = usuarioActual && usuarioActual.usuario === "admin";
 
    lista.forEach((p) => {
        const col = document.createElement("div");
        col.className = "col-md-3 col-sm-6";
 
        // Botones de Editar/Eliminar solo se agregan si el usuario es admin
        const botonesAdmin = esAdmin
            ? `
                <button class="btn btn-sm btn-warning" onclick="editarPelicula(${p.id})">
                    <i class="bi bi-pencil"></i> Editar
                </button>
                <button class="btn btn-sm btn-danger" onclick="eliminarPelicula(${p.id})">
                    <i class="bi bi-trash"></i> Eliminar
                </button>
              `
            : "";
 
        col.innerHTML = `
            <div class="movie-card">
                <img src="${p.imagen}" class="movie-image" alt="${p.titulo}">
                <div class="movie-content">
                    <h5 class="movie-title">${p.titulo}</h5>
                    <span class="movie-genre">${p.genero}</span>
                    <p class="movie-meta"><strong>Director:</strong> ${p.director}</p>
                    <p class="movie-meta"><strong>Año:</strong> ${p.anio}</p>
                    <p class="movie-rating">${p.calificacion} ⭐</p>
                    <p class="movie-description">${p.descripcion}</p>
                    <div class="movie-actions">
                        <button class="btn btn-sm btn-info" onclick="verDetalles(${p.id})">
                            <i class="bi bi-eye"></i> Ver
                        </button>
                        ${botonesAdmin}
                    </div>
                </div>
            </div>
        `;
 
        gridPeliculas.appendChild(col);
    });
}
 
/* ============================================================
   FILTROS (BÚSQUEDA Y GÉNERO)
   ============================================================ */
 
function filtrarPeliculas() {
    const textoBusqueda = document.getElementById("inputBuscar").value.trim().toLowerCase();
    const generoSeleccionado = document.getElementById("selectGenero").value;
 
    let resultado = peliculasGlobales;
 
    if (textoBusqueda !== "") {
        resultado = resultado.filter((p) =>
            p.titulo.toLowerCase().includes(textoBusqueda)
        );
    }
 
    if (generoSeleccionado !== "") {
        resultado = resultado.filter((p) => p.genero === generoSeleccionado);
    }
 
    renderizarGrid(resultado);
}
 
document.getElementById("inputBuscar").addEventListener("input", filtrarPeliculas);
document.getElementById("selectGenero").addEventListener("change", filtrarPeliculas);
 
/* ============================================================
   INICIALIZACIÓN
   ============================================================ */
 
document.addEventListener("DOMContentLoaded", function () {
    inicializarLocalStorage();
 
    const sesion = obtenerSesion();
 
    if (sesion) {
        usuarioActual = sesion;
        mostrarMainContent();
        peliculasGlobales = obtenerPeliculas();
        renderizarSlider();
        renderizarGrid(peliculasGlobales);
    } else {
        mostrarLogin();
    }
});