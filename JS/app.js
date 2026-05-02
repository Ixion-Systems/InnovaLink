async function validarAccesoMariaDB(user, pass) {
    const API_URL = 'http://localhost:8080/login'; 
    
    try {
        const respuesta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: user, password: pass })
        });
        return await respuesta.json(); 
    } catch (error) {
        console.error("Error de conexión:", error);
        return { success: false, message: "Error de red" };
    }
}

async function registrarUsuario() {
    const inputs = document.querySelectorAll('.input-estilo1');
    const nombre = inputs[0].value;
    const password = inputs[1].value;

    const combo = document.querySelector('.comboF');
    const tipoUsuario = combo.value;

    const idRol = (tipoUsuario === "Emprendedor") ? 1 : 2;

    if (!nombre || !password) {
        alert("Por favor, completa todos los campos.");
        return;
    }
    const datos = {
        nombre: nombre,
        password: password,
        idRol: idRol
    };

    try {
        const respuesta = await fetch('http://localhost:8080/registro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        if (respuesta.ok) {
            const texto = await respuesta.text();
            alert("Respuesta del servidor: " + texto);
        } else {
            alert("Error al registrar. El servidor respondió con un error.");
        }
    } catch (error) {
        console.error("Error de conexión:", error);
        alert("No se pudo conectar con el servidor. Asegurate de que NetBeans esté corriendo.");
    }
}

async function simularConsulta() {
    // 1. Obtener los elementos del DOM
    const inputs = document.querySelectorAll('.input-estilo1');
    const user = inputs[0].value;
    const pass = inputs[1].value;
    const boton = document.getElementById('boton-ingreso');

    // 2. Validación visual inmediata
    if (!user || !pass) {
        alert("Por favor, completa los campos.");
        return;
    }

    boton.style.opacity = "0.7"; 
    boton.style.cursor = "wait"; 

    // 3. Ejecutar la conexión real
    const resultado = await validarAccesoMariaDB(user, pass);

    // 4. Lógica de respuesta
    if (resultado.success) {
        window.location.href = 'mainPageU.html'; 
    } else {
        alert("Error de autenticación: Verifica tus credenciales.");
        boton.style.opacity = "1"; 
        boton.style.cursor = "pointer";
    }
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