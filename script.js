// Datos simulados de profesionales con imágenes
const servicios = [
    { 
        nombre: "Carlos López", 
        profesion: "Plomero", 
        telefono: "555-1234", 
        ciudad: "Ciudad de México", 
        imagen: "plomero.jpg"
    },
    { 
        nombre: "Roberto García", 
        profesion: "Electricista", 
        telefono: "555-5678", 
        ciudad: "Guadalajara", 
        imagen: "electricista.jpg"
    },
    { 
        nombre: "Ana Maria", 
        profesion: "Diseñador Gráfico", 
        telefono: "555-8765", 
        ciudad: "Monterrey", 
        imagen: "diseño.jpeg"
    },
    { 
        nombre: "Jose Torres", 
        profesion: "Carpintera", 
        telefono: "555-2345", 
        ciudad: "Puebla", 
        imagen: "Carpintero.jpeg"
    },
    { 
        nombre: "Haziel Ramírez", 
        profesion: "Jardinero", 
        telefono: "555-9988", 
        ciudad: "Querétaro", 
        imagen: "jardinero.webp"
    }
];

// Mostrar los servicios en la página
const contenedor = document.getElementById("lista-servicios");

function mostrarServicios(lista) {
    contenedor.innerHTML = "";
    lista.forEach(s => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <img src="${s.imagen}" alt="${s.profesion}" class="imagen-servicio">
            <h3>${s.nombre}</h3>
            <p><strong>Profesión:</strong> ${s.profesion}</p>
            <p><strong>Teléfono:</strong> ${s.telefono}</p>
            <p><strong>Ciudad:</strong> ${s.ciudad}</p>
        `;
        contenedor.appendChild(card);
    });
}

mostrarServicios(servicios);

// Función de búsqueda
document.getElementById("buscar").addEventListener("input", e => {
    const texto = e.target.value.toLowerCase();
    const filtrados = servicios.filter(s =>
        s.nombre.toLowerCase().includes(texto) ||
        s.profesion.toLowerCase().includes(texto) ||
        s.ciudad.toLowerCase().includes(texto)
    );
    mostrarServicios(filtrados);
});
