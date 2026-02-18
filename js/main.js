
/* --- EJERCICIO 1 - Galería pantalla completa --- */
window.addEventListener('load', function() {
    const imagenes = document.querySelectorAll('.galeria img');

    imagenes.forEach(img => {
        img.addEventListener('click', function() {
            // crear overlay
            const overlay = document.createElement('div');
            overlay.classList.add('overlay-img');

            // crear imagen ampliada
            const imgGrande = document.createElement('img');
            imgGrande.src = img.src;

            overlay.appendChild(imgGrande);
            document.body.appendChild(overlay);

            // cerrar al hacer click
            overlay.addEventListener('click', () => {
                overlay.remove();
            });
        });
    });
});


/* --- EJERCICIO 2 - Registro en mayúsculas --- */
// tras cargar el documento...
window.addEventListener('load', function(){

    var inputs = document.querySelectorAll('input.mayusculas');

    for (let input of inputs){
        input.onkeyup = function(){
            this.value = this.value.toUpperCase();
        }
    }

});


/* --- EJERCICIO 3 - Redirección shift + ---- */
document.addEventListener('keydown', function(e) {
    if(e.shiftKey && e.key.toLowerCase() === 'q') {
        window.location.href = 'contacto.html';
    }
});


/* --- EJERCICIO 4 - Slider de imágenes portada --- */

// Número de imágenes según ancho (como segundo código)
let aColocar2 = innerWidth > 400 ? (innerWidth > 800 ? 4 : 2) : 1;

// Configuración tipo objeto
const configGaleria = {
    numImagenes: aColocar2,
    tiempo: 10000, // milisegundos
    fotos: [
        'imagenes/hotel1.jpg',
        'imagenes/hotel2.jpg',
        'imagenes/hotel3.jpg',
        'imagenes/hotel4.jpg',
        'imagenes/hotel5.jpg',
        'imagenes/hotel6.jpg'
    ]
};

// índice global
let i = 0;

// Mostrar imágenes
function mostrar() {
    const imagenes = document.querySelectorAll('#galeria img');

    for (let j = 0; j < imagenes.length; j++) {
        imagenes[j].src =
            configGaleria.fotos[(i + j) % configGaleria.fotos.length];
    }
}

// Navegación
function avanzar() {
    i = (i + 1) % configGaleria.fotos.length;
    mostrar();
}

function retroceder() {
    i = (i - 1 + configGaleria.fotos.length) % configGaleria.fotos.length;
    mostrar();
}

// Ajustar si cambia tamaño
window.addEventListener('resize', () => {
    configGaleria.numImagenes =
        innerWidth > 400 ? (innerWidth > 800 ? 4 : 2) : 1;
});

// Inicialización
window.addEventListener('load', function () {

    document.getElementById('botonNext')
        .addEventListener('click', avanzar);

    document.getElementById('botonBack')
        .addEventListener('click', retroceder);

    mostrar();

    // Auto avance
    setInterval(avanzar, configGaleria.tiempo);
});


/* --- EJERCICIO 5 - Lista de vídeos en bucle --- */
 var lista = ['video/video1.mp4','video/video2.mp4','video/video3.mp4'];
        var indice = 1;

        window.onload = function(){
            var video = document.getElementById("video");
            var info = document.getElementById("info");

            video.onended = function(){ // al acabar el video
                this.src = lista[indice]; // pone el siguiente
                info.innerHTML = 'Reproduciendo: ' + lista[indice];
                indice = (indice + 1) % lista.length; // actualiza índice
                this.play(); // vuelve a reproducir
            }
        }


/* --- EJERCICIO 6 - Aviso cookies --- */

document.addEventListener('DOMContentLoaded', function() {
    if(!localStorage.getItem('cookiesAceptadas')) {
        const aviso = document.createElement('div');
        aviso.id = 'aviso-cookies';
        aviso.style.position = 'fixed';
        aviso.style.bottom = '0';
        aviso.style.left = '0';
        aviso.style.width = '100%';
        aviso.style.background = '#333';
        aviso.style.color = 'white';
        aviso.style.padding = '15px';
        aviso.style.textAlign = 'center';
        aviso.style.zIndex = '1000';
        aviso.innerHTML = `
            <span>Este sitio usa cookies. ¿Aceptas todas las cookies?</span>
            <button id="aceptar-cookies">Aceptar</button>
            <button id="rechazar-cookies">Rechazar</button>
        `;
        document.body.appendChild(aviso);

        document.getElementById('aceptar-cookies').addEventListener('click', function() {
            localStorage.setItem('cookiesAceptadas', 'true');
            aviso.style.display = 'none';
        });

        document.getElementById('rechazar-cookies').addEventListener('click', function() {
            window.location.href = 'https://duckduckgo.com/';
        });
    }
});

/* --- BUSCADOR --- */

const inputBuscador = document.getElementById('buscadorInput');
const elementos = document.querySelectorAll('main h1, main p');

inputBuscador.addEventListener('keyup', function() {
    const texto = inputBuscador.value.toLowerCase();

    elementos.forEach(el => {
        const contenido = el.textContent.toLowerCase();

        if (contenido.includes(texto)) {
            el.style.display = '';
        } else {
            el.style.display = 'none';
        }
    });
});


