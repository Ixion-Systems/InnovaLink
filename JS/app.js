let paginaActual = 1;
const perfilesPorPagina = 30;
let contenedorActivo = '';

async function validarAccesoMariaDB() {
    const inputs = document.querySelectorAll('.input-estilo1');
    const user = inputs[0].value;
    const pass = inputs[1].value;
    const API_URL = 'http://localhost:8080/login'; 
    
    try {
        const respuesta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: user, password: pass })
        });
        
        const datos = await respuesta.json(); 
        
        if (datos.success === true) {
            
            if (datos.idRol === 1) {
                // Es un Emprendedor
                window.location.href = "mainPageE.html";
            } else if (datos.idRol === 2) {
                // Es un Usuario Común
                window.location.href = "mainPageU.html";
            }
            
        } else {
            alert(datos.mensaje); 
        }

        return datos; 
        
    } catch (error) {
        console.error("Error de conexión:", error);
        alert("No se pudo conectar con el servidor. Verifica que NetBeans esté corriendo.");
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
            if (idRol === 1) {
                window.location.href = "mainPageE.html";
            } else {
                window.location.href = "mainPageU.html";
            }
        } else {
            alert("Error al registrar. El servidor respondió con un error.");
        }
    } catch (error) {
        console.error("Error de conexión:", error);
        alert("No se pudo conectar con el servidor. Asegurate de que NetBeans esté corriendo.");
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

const perfilesEmprendedores = [
    {
        nombre: "Nicolás Pereira",
        emprendimiento: "Ixion Systems",
        descripcion: "Desarrollo integral de sistemas, aplicaciones web y servidores a medida para potenciar el crecimiento tecnológico corporativo."
    },
    {
        nombre: "Juan Sirota",
        emprendimiento: "InnovaLink",
        descripcion: "Plataforma web que conecta el talento emprendedor con inversores dispuestos a financiar el desarrollo de nuevas ideas."
    },
    {
        nombre: "Sofía Martínez",
        emprendimiento: "EcoTrack",
        descripcion: "App móvil impulsada por IA para que empresas y usuarios midan, gestionen y reduzcan su huella de carbono diaria."
    },
    {
        nombre: "Lucas Gómez",
        emprendimiento: "FinanzaYa",
        descripcion: "Plataforma interactiva de educación financiera y gestión inteligente de ahorros orientada a jóvenes de Latinoamérica."
    },
    {
        nombre: "Valeria Ríos",
        emprendimiento: "SaludConnect",
        descripcion: "Sistema de telemedicina enfocado en conectar médicos especialistas con pacientes en zonas rurales de difícil acceso."
    },
    {
        nombre: "Martín Silva",
        emprendimiento: "AgroDrone",
        descripcion: "Servicio de monitoreo de cultivos mediante drones automatizados para optimizar tiempos de riego y uso de fertilizantes."
    },
    {
        nombre: "Camila Torres",
        emprendimiento: "EducaMente",
        descripcion: "Plataforma interactiva con juegos educativos diseñados específicamente para potenciar la atención de niños con TDAH."
    },
    {
        nombre: "Javier Ponce",
        emprendimiento: "CriptoSafe",
        descripcion: "Billetera virtual descentralizada con seguridad biométrica y sistema de almacenamiento en frío para activos digitales."
    },
    {
        nombre: "Lucía Fernández",
        emprendimiento: "VentaRápida",
        descripcion: "E-commerce inclusivo y descentralizado para que artesanos y pequeños productores locales vendan sin comisiones altas."
    },
    {
        nombre: "Diego Castro",
        emprendimiento: "UrbanMove",
        descripcion: "Red de alquiler de scooters eléctricos con estaciones de carga solar distribuidas en puntos clave de la ciudad."
    },
    {
        nombre: "Ana Belén",
        emprendimiento: "NutriVital",
        descripcion: "Suscripción mensual de planes alimenticios saludables creados por algoritmos en base al ADN y objetivos físicos."
    },
    {
        nombre: "Carlos Ruiz",
        emprendimiento: "AutoTurnos",
        descripcion: "Software SaaS en la nube para la gestión automatizada de turnos e inventarios en talleres mecánicos y lavaderos."
    },
    {
        nombre: "Elena Vargas",
        emprendimiento: "PetRescue",
        descripcion: "Red social colaborativa para facilitar la adopción, tránsito y rescate de animales en situación de calle."
    },
    {
        nombre: "Fernando Paz",
        emprendimiento: "BuildSmart",
        descripcion: "Herramienta de gestión de proyectos e inventarios en tiempo real exclusiva para medianas empresas constructoras."
    },
    {
        nombre: "Gabriela Luna",
        emprendimiento: "CodeKids",
        descripcion: "Academia virtual gamificada que enseña lógica de programación, desarrollo de videojuegos y robótica a niños."
    },
    {
        nombre: "Hugo Navarro",
        emprendimiento: "CleanCity",
        descripcion: "Sistema de sensores IoT instalados en contenedores para optimizar las rutas de recolección de basura urbana."
    },
    {
        nombre: "Inés Molina",
        emprendimiento: "ModaCircular",
        descripcion: "Marketplace seguro para la compra, venta e intercambio de prendas de vestir de segunda mano de primeras marcas."
    },
    {
        nombre: "Jorge Medina",
        emprendimiento: "ChefEnCasa",
        descripcion: "Plataforma que conecta a chefs privados independientes con clientes que buscan cenas exclusivas a domicilio."
    },
    {
        nombre: "Laura Gil",
        emprendimiento: "EnglishNow",
        descripcion: "App de aprendizaje de idiomas que utiliza inteligencia artificial para simular conversaciones con tutores nativos."
    },
    {
        nombre: "Marcos Vega",
        emprendimiento: "FitTrack Pro",
        descripcion: "Wearables económicos con sincronización directa en la nube para deportistas amateur que buscan estadísticas precisas."
    },
    {
        nombre: "Natalia Ortiz",
        emprendimiento: "ViajeLocal",
        descripcion: "Agencia de turismo digital enfocada en ofrecer experiencias inmersivas y hospedajes en pueblos rurales ocultos."
    },
    {
        nombre: "Omar Rojas",
        emprendimiento: "SecurityCam AI",
        descripcion: "Cámaras de seguridad de bajo costo con reconocimiento facial y alertas tempranas enlazadas al celular del usuario."
    },
    {
        nombre: "Paula Herrera",
        emprendimiento: "GreenEnergy",
        descripcion: "Fabricación de paneles solares portátiles, livianos y plegables ideales para campings y zonas sin acceso eléctrico."
    },
    {
        nombre: "Roberto Díaz",
        emprendimiento: "AudioBooksLATAM",
        descripcion: "Plataforma de audiolibros grabados exclusivamente por reconocidos actores de doblaje latinoamericanos."
    },
    {
        nombre: "Silvia Peña",
        emprendimiento: "MentalPeace",
        descripcion: "Aplicación móvil de meditación guiada y mindfulness que incluye acceso a soporte psicológico profesional 24/7."
    },
    {
        nombre: "Tomás Aguirre",
        emprendimiento: "DeliveryPro",
        descripcion: "Logística de última milla con vehículos eléctricos exclusiva para restaurantes de alta gastronomía y catering."
    },
    {
        nombre: "Úrsula Blanco",
        emprendimiento: "ArtDigital",
        descripcion: "Galería virtual inmersiva y marketplace de NFTs diseñado exclusivamente para promover artistas emergentes latinos."
    },
    {
        nombre: "Víctor Cruz",
        emprendimiento: "SmartHome Lite",
        descripcion: "Módulos WiFi plug-and-play que permiten la automatización de hogares clásicos a un costo sumamente accesible."
    },
    {
        nombre: "Ximena Soto",
        emprendimiento: "AquaPure",
        descripcion: "Filtros de agua ecológicos, económicos y 100% biodegradables diseñados para el consumo doméstico seguro."
    },
    {
        nombre: "Yamil Cabrera",
        emprendimiento: "EventosYa",
        descripcion: "Software gestor integral para la planificación, presupuesto y contratación de servicios para eventos y bodas."
    },
    {
        nombre: "Zaira Mendoza",
        emprendimiento: "LegalTech",
        descripcion: "Plataforma de asesoramiento legal automatizado mediante chatbots avanzados, orientada a pymes y startups."
    },
    {
        nombre: "Andrés Silva",
        emprendimiento: "CodeReviewer AI",
        descripcion: "Inteligencia artificial que analiza repositorios de código en tiempo real para detectar vulnerabilidades de seguridad."
    },
    {
        nombre: "Nahuel Acosta",
        emprendimiento: "Teacher AI",
        descripcion: "Inteligencia artificial que es capaz de enseñar cualquier materia a través de explicaciones personalizadas."
    },
    {
        nombre: "Carla Pineda",
        emprendimiento: "AgroSmart",
        descripcion: "Sensores de suelo conectados a la nube para optimizar el riego y predecir plagas en cultivos de pequeños productores agrícolas."
    },
    {
        nombre: "Felipe Moreno",
        emprendimiento: "NeuroSleep",
        descripcion: "Diadema inteligente que emite ondas sonoras personalizadas para mejorar la calidad del sueño profundo y reducir el insomnio."
    },
    {
        nombre: "Diana Ortiz",
        emprendimiento: "BlockVote",
        descripcion: "Sistema de votación digital basado en blockchain que garantiza elecciones transparentes, anónimas y libres de fraudes."
    },
    {
        nombre: "Esteban Navarro",
        emprendimiento: "ReciclaBot",
        descripcion: "Robots compactos con visión artificial para clasificar automáticamente residuos reciclables en oficinas y centros comerciales."
    },
    {
        nombre: "Beatriz Lozano",
        emprendimiento: "SkillMatch",
        descripcion: "Plataforma que utiliza IA para conectar freelancers con empresas analizando sus habilidades reales mediante pruebas prácticas."
    },
    {
        nombre: "Héctor Vidal",
        emprendimiento: "AquaSmart",
        descripcion: "Dispositivos IoT para hogares que detectan fugas de agua microscópicas y cortan el suministro automáticamente para evitar daños."
    },
    {
        nombre: "Gloria Salas",
        emprendimiento: "ArteAccesible",
        descripcion: "Impresión 3D de obras de arte clásicas con texturas guiadas para que personas con discapacidad visual puedan experimentar el arte."
    },
    {
        nombre: "Ignacio Vega",
        emprendimiento: "AutoPark AI",
        descripcion: "Sistema de cámaras para estacionamientos que guía a los conductores al espacio libre más cercano usando una app móvil."
    },
    {
        nombre: "Julieta Rivas",
        emprendimiento: "NutriScan",
        descripcion: "App que escanea códigos de barras y alerta sobre alérgenos e ingredientes perjudiciales basados en el perfil médico del usuario."
    },
    {
        nombre: "Kevin Castro",
        emprendimiento: "SolarRent",
        descripcion: "Marketplace para alquilar techos solares: permite a usuarios sin espacio invertir en paneles ubicados en edificios industriales."
    },
    {
        nombre: "Lorena Paz",
        emprendimiento: "VR Therapy",
        descripcion: "Entornos de realidad virtual diseñados por psicólogos para el tratamiento gradual de fobias y trastornos de ansiedad."
    },
    {
        nombre: "Mauricio Gil",
        emprendimiento: "ChefRobot",
        descripcion: "Brazo robótico compacto para cocinas de restaurantes capaz de preparar recetas estandarizadas y reducir tiempos de espera."
    },
    {
        nombre: "Nadia Herrero",
        emprendimiento: "KinesiApp",
        descripcion: "Rehabilitación física en casa mediante visión artificial que corrige la postura del paciente durante sus ejercicios."
    },
    {
        nombre: "Oscar Blanco",
        emprendimiento: "CryptoTax",
        descripcion: "Software que automatiza el cálculo de impuestos sobre criptomonedas cruzando datos de múltiples exchanges y wallets."
    },
    {
        nombre: "Patricia Arce",
        emprendimiento: "EcoPack",
        descripcion: "Fabricación de embalajes industriales biodegradables a partir de micelio de hongos y residuos agrícolas locales."
    },
    {
        nombre: "Quintín Mora",
        emprendimiento: "DroneDeliver",
        descripcion: "Software de gestión de flotas de drones para entregas de suministros médicos urgentes en zonas de difícil acceso."
    },
    {
        nombre: "Raquel Soto",
        emprendimiento: "MindJournal",
        descripcion: "Diario digital con análisis de sentimiento que ayuda a los usuarios a identificar patrones emocionales y mejorar su salud mental."
    },
    {
        nombre: "Sebastián Luna",
        emprendimiento: "AeroClean",
        descripcion: "Purificadores de aire urbanos con forma de mobiliario público que filtran el smog y generan zonas de aire limpio en la ciudad."
    },
    {
        nombre: "Teresa Campos",
        emprendimiento: "LegalSign",
        descripcion: "Gestor de contratos inteligentes con firmas criptográficas verificables legalmente y ejecución automática de cláusulas."
    },
    {
        nombre: "Ulises Peña",
        emprendimiento: "SportData",
        descripcion: "Chalecos con sensores de bajo costo para equipos de fútbol amateur que miden rendimiento físico y mapas de calor."
    },
    {
        nombre: "Verónica Rey",
        emprendimiento: "PetCare AI",
        descripcion: "Collar inteligente que monitoriza los signos vitales de las mascotas y predice enfermedades antes de que presenten síntomas."
    },
    {
        nombre: "Walter Díaz",
        emprendimiento: "BIM Cloud",
        descripcion: "Plataforma en la nube para renderizado en tiempo real de modelos arquitectónicos complejos sin necesidad de hardware potente."
    },
    {
        nombre: "Ximena Flores",
        emprendimiento: "AgroMarket",
        descripcion: "Plataforma que elimina intermediarios conectando directamente a agricultores locales con restaurantes y supermercados."
    },
    {
        nombre: "Yolanda Cruz",
        emprendimiento: "SafeDrive",
        descripcion: "App que bloquea distracciones del celular mientras se conduce y recompensa a los usuarios jóvenes por buenos hábitos al volante."
    },
    {
        nombre: "Zacarías Ríos",
        emprendimiento: "HoloClass",
        descripcion: "Aulas virtuales con hologramas interactivos para estudiantes de medicina, permitiendo disecciones virtuales en 3D."
    },
    {
        nombre: "Adriana Montes",
        emprendimiento: "CodeSecure",
        descripcion: "Auditoría automatizada de contratos inteligentes en la blockchain para prevenir hackeos y pérdidas de fondos en Web3."
    },
    {
        nombre: "Bruno Cabrera",
        emprendimiento: "RentMyCar",
        descripcion: "Plataforma de carsharing peer-to-peer con seguro integrado por blockchain, donde los dueños alquilan sus autos sin uso."
    },
    {
        nombre: "Cecilia Ortiz",
        emprendimiento: "BioFuel Tech",
        descripcion: "Conversión de aceites de cocina usados en biocombustible para flotas de transporte público mediante reactores compactos."
    },
    {
        nombre: "Darío Vargas",
        emprendimiento: "SoundShield",
        descripcion: "Paneles acústicos activos para oficinas abiertas que cancelan el ruido ambiental utilizando frecuencias inversas."
    },
    {
        nombre: "Erika Salazar",
        emprendimiento: "SeniorConnect",
        descripcion: "Tablet con interfaz ultra simplificada para que adultos mayores sin experiencia tecnológica realicen videollamadas fácilmente."
    }
];

if (document.getElementById('contenedor-catalogo')) {
    // 1. Estamos en profilesPage.html (Ver Perfiles)
    contenedorActivo = 'contenedor-catalogo';
    mostrarPagina(perfilesEmprendedores); // Cargamos todos
    
} else if (document.getElementById('contenedor-resultados')) {
    // 2. Estamos en searchProfilesPage.html (Buscar Perfiles)
    contenedorActivo = 'contenedor-resultados';
    mostrarPagina(perfilesEmprendedores); // Cargamos todos al inicio
}


function abrirPerfil(idPerfil) {
    alert("Abriendo datos de: " + idPerfil);
    window.location.href = "profileInfoPageU.html?id=" + idPerfil;
}

function renderizarTarjetas(listaDePerfiles, contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    
    if (!contenedor) return; 

    contenedor.innerHTML = '';
    
    if (listaDePerfiles.length === 0) {
        contenedor.innerHTML = '<p style="color: #64748b; font-size: 18px; text-align: center; width: 100%; grid-column: 1 / -1;">No se encontraron perfiles con esa búsqueda.</p>';
        return;
    }

    listaDePerfiles.forEach(perfil => {
        const tarjetaHTML = `
            <div class="tarjeta-perfil">
                <div>
                    <h3>${perfil.nombre}</h3>
                    <h2>${perfil.emprendimiento}</h2>
                    <p>${perfil.descripcion}</p>
                </div>
                <button class="boton-ver-perfil" onclick="abrirPerfil('${perfil.nombre}')">Ver Perfil</button>
            </div>
        `;
        contenedor.innerHTML += tarjetaHTML;
    });
}

function filtrarPerfiles() {
    const textoBusqueda = document.getElementById('input-busqueda').value.toLowerCase();
    const resultadosFiltrados = perfilesEmprendedores.filter(perfil => {
        return perfil.nombre.toLowerCase().startsWith(textoBusqueda);
    });
    paginaActual = 1; 

    mostrarPagina(resultadosFiltrados);
}

if (document.getElementById('input-busqueda')) {
    mostrarPagina(perfilesEmprendedores); 
}

function mostrarPagina(listaCompleta) {
    const indiceInicio = (paginaActual - 1) * perfilesPorPagina;
    const indiceFin = paginaActual * perfilesPorPagina;
    
    const perfilesRecortados = listaCompleta.slice(indiceInicio, indiceFin);
    
    renderizarTarjetas(perfilesRecortados, contenedorActivo);
    
    actualizarBotonesPaginacion(listaCompleta);
}

// --- SISTEMA DE PAGINACIÓN ---

function actualizarBotonesPaginacion(listaCompleta) {
    const contenedorNumeros = document.getElementById('numeros-pagina');
    if (!contenedorNumeros) return; 

    contenedorNumeros.innerHTML = ''; 

    let totalPaginas = Math.ceil(listaCompleta.length / perfilesPorPagina);
    
    if (totalPaginas === 0) totalPaginas = 1;

    for (let i = 1; i <= totalPaginas; i++) {
        const boton = document.createElement('button');
        boton.innerText = i;
        
        if (i === paginaActual) {
            boton.classList.add('btn-numero', 'activo');
        } else {
            boton.classList.add('btn-numero');
        }

        boton.onclick = () => {
            paginaActual = i;               // Cambiamos el número de página
            mostrarPagina(listaCompleta);   // Volvemos a renderizar
            window.scrollTo(0, 0);          // (Opcional) Sube la pantalla arriba al cambiar de página
        };

        contenedorNumeros.appendChild(boton);
    }

    const btnAnterior = document.getElementById('btn-anterior');
    const btnSiguiente = document.getElementById('btn-siguiente');

    btnAnterior.onclick = () => {
        if (paginaActual > 1) {
            paginaActual--;
            mostrarPagina(listaCompleta);
            window.scrollTo(0, 0);
        }
    };

    btnSiguiente.onclick = () => {
        if (paginaActual < totalPaginas) {
            paginaActual++;
            mostrarPagina(listaCompleta);
            window.scrollTo(0, 0);
        }
    };
}

//-----SECCION DE PERFIL EMPRENDEDOR-----

function crearPerfil() { 
    alert("¡Perfil creado con éxito!");

    window.location.href = "mainPageE.html"; 
}

function editarPerfil() { 
    alert("¡Perfil editado con éxito!");

    window.location.href = "mainPageE.html"; 
}