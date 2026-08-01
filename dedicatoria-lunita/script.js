document.addEventListener("DOMContentLoaded", () => {
    /* =========================================
       CONFIGURACIÓN
    ========================================= */
    const fechaInicio = new Date(2023, 11, 17, 0, 0, 0);

    /* =========================================
       ELEMENTOS
    ========================================= */
    const abrirBtn = document.getElementById("abrirBtn");
    const pantallaInicio = document.getElementById("inicio");
    const contenido = document.getElementById("contenido");
    const musicaBtn = document.getElementById("musicaBtn");
    const musica = document.getElementById("musica");

    function activarMusica() {
        if (!musica) return;
        musica.muted = false;
        musica.volume = 1;
        musica.currentTime = 0;
        musica.play().catch((error) => {
            console.warn("No se pudo reproducir la música:", error);
        });
    }

    abrirBtn.addEventListener("click", () => {
        pantallaInicio.classList.add("cerrada");
        contenido.classList.remove("oculto");
        activarMusica();
    });

    musicaBtn.addEventListener("click", () => {
        if (!musica) return;
        if (musica.paused) {
            activarMusica();
            musicaBtn.textContent = "♫";
        } else {
            musica.pause();
            musicaBtn.textContent = "♪";
        }
    });

    document.body.addEventListener("click", activarMusica, { once: true });

    /* =========================================
       CONTADOR
    ========================================= */
    function actualizarContador() {
        const ahora = new Date();
        let diferencia = ahora - fechaInicio;
        if (diferencia < 0) {
            diferencia = 0;
        }
        const segundosTotales = Math.floor(diferencia / 1000);
        const dias = Math.floor(segundosTotales / 86400);
        const horas = Math.floor((segundosTotales % 86400) / 3600);
        const minutos = Math.floor((segundosTotales % 3600) / 60);
        const segundos = segundosTotales % 60;
        document.getElementById("dias").textContent =
            dias.toLocaleString("es-MX");
        document.getElementById("horas").textContent =
            String(horas).padStart(2, "0");
        document.getElementById("minutos").textContent =
            String(minutos).padStart(2, "0");
        document.getElementById("segundos").textContent =
            String(segundos).padStart(2, "0");
    }
    actualizarContador();
    setInterval(actualizarContador, 1000);

    /* =========================================
       CORAZONES FLOTANTES
    ========================================= */
    function crearCorazon() {
        const corazon = document.createElement("div");
        corazon.innerHTML = "♥";
        corazon.style.position = "fixed";
        corazon.style.left = Math.random() * 100 + "vw";
        corazon.style.bottom = "-30px";
        corazon.style.fontSize =
            (10 + Math.random() * 15) + "px";
        corazon.style.color = "rgba(255, 92, 145, .5)";
        corazon.style.pointerEvents = "none";
        corazon.style.zIndex = "1";
        const duracion = 5 + Math.random() * 5;
        corazon.style.transition =
            `transform ${duracion}s linear,
             opacity ${duracion}s linear`;
        document.body.appendChild(corazon);
        setTimeout(() => {
            corazon.style.transform =
                `translateY(-110vh)
                 translateX(${(Math.random() - .5) * 150}px)
                 rotate(${Math.random() * 360}deg)`;
            corazon.style.opacity = "0";
        }, 50);
        setTimeout(() => {
            corazon.remove();
        }, duracion * 1000 + 100);
    }
    setInterval(crearCorazon, 900);

    function aplicarFallbackImagenes() {
        const placeholder = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
                <rect width="800" height="1000" fill="#1a1028"/>
                <circle cx="400" cy="360" r="180" fill="#ff5c91" fill-opacity="0.25"/>
                <path d="M300 360c0-55 45-100 100-100s100 45 100 100c0 55-45 100-100 100s-100-45-100-100Z" fill="#ff5c91"/>
                <rect x="220" y="610" width="360" height="140" rx="70" fill="#ffffff" fill-opacity="0.12"/>
                <text x="400" y="690" text-anchor="middle" font-family="Segoe UI, Arial" font-size="38" fill="#ffffff">Imagen no disponible</text>
            </svg>
        `)}`;

        document.querySelectorAll("img").forEach((img) => {
            img.addEventListener("error", () => {
                if (img.dataset.fallbackAplicado === "true") return;
                img.dataset.fallbackAplicado = "true";
                img.src = placeholder;
                img.alt = img.alt || "Imagen no disponible";
            });
        });
    }

    aplicarFallbackImagenes();
});