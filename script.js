/*Menu desplegable*/

let lanzador = "#enlace-menu";
let desplegable = "#menu";
let despliegaClase = "menu-desplegado";

function nav() {
    let lanz = document.querySelector(lanzador);
    lanz.addEventListener("click", despliegaMenu);
}

function despliegaMenu() {
    let despl = document.querySelector(desplegable);
    despl.classList.toggle(despliegaClase);
}

nav(); 



//Scroll bonito 


const secciones = document.querySelectorAll("section");
const enlaces = document.querySelectorAll(".navbar ul li a");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            document.querySelectorAll(".navbar ul li").forEach((li) => {
                li.classList.remove("activa");
            });
            const id = entrada.target.getAttribute("id");
            const enlaceActivo = document.querySelector(`.navbar ul li a[href="#${id}"]`);
            if (enlaceActivo) {
                enlaceActivo.parentElement.classList.add("activa");
            }
        }
    });
}, {
    threshold: 0.4
});

secciones.forEach((seccion) => observador.observe(seccion));


const elementosAnimados = document.querySelectorAll(".animar");

const observadorAnimacion = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
        }
    });
}, { threshold: 0.1,
     rootMargin: "-10% 0px -10% 0px"
 });

elementosAnimados.forEach((el) => observadorAnimacion.observe(el));


//Cookies
function aceptarCookies() {
    document.getElementById("cookies").style.display = "none";
}

function rechazarCookies() {
    document.getElementById("cookies").style.display = "none";
}