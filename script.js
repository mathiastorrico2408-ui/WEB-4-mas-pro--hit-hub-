const paginas = {

    inicio: `
        <div class="hero">
            <h1>Hola, soy Matteo 👋</h1>
            <p>Desarrollador Frontend en progreso</p>
        </div>
    `,

    about: `
        <h1>Sobre mí</h1>
        <p>Estoy aprendiendo HTML, CSS y JavaScript y creando mis primeros proyectos.</p>
    `,

    proyectos: `
        <h1>Mis Proyectos</h1>

        <div class="card-container">

            <div class="card">
                <h3>Web básica</h3>
                <p>Mi primer proyecto con HTML, CSS y JS</p>
                <a href="#">Ver proyecto</a> <!-- 🔗 LINK -->
            </div>

            <div class="card">
                <h3>Mini App</h3>
                <p>Aplicación dinámica con JavaScript</p>
                <a href="#">Ver proyecto</a>
            </div>

        </div>
    `,

    contacto: `
        <h1>Contacto</h1>
        <p>Email: tuemail@gmail.com</p>
        <p>GitHub: github.com/tuusuario</p>
    `
};

function cambiarPagina(pagina) {
    let contenedor = document.getElementById("contenido");
    /* paginas = diferentes pantallas guardadas
    pagina = cuál querés mostrar
    innerHTML = reemplaza la pantalla */

    contenedor.style.opacity = 0;

    setTimeout(() => {
        contenedor.innerHTML = paginas[pagina];
        contenedor.style.opacity = 1;
    }, 300);
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");

    localStorage.setItem("modoOscuro",
        document.body.classList.contains("dark")
    );
}

if (localStorage.getItem("modoOscuro") === "true") {
    document.body.classList.add("dark");
}

cambiarPagina("inicio");