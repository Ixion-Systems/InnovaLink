function simularConsulta() {
    const boton = document.getElementById('boton-ingreso');
    boton.style.opacity = "0.7"; 
    boton.style.cursor = "wait"; 
    
    setTimeout(() => {
        window.location.href = 'mainPageU.html'; 
    }, 2000); 
}

function CerrarSesion() {
    const boton = document.getElementById('boton-cerrarSesion');
    boton.style.opacity = "0.7"; 
    boton.style.cursor = "wait";

    const respuesta = confirm("¿Estás seguro de que deseas cerrar sesión?");

    if (respuesta === true) {
        window.location.href = 'welcomePage.html';
    } else {
        boton.style.opacity = "1"; 
        boton.style.cursor = "pointer";
    }
}