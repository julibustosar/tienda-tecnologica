let productos = [];

document.getElementById("cargarDatos").addEventListener("click", cargarJSON);
document.getElementById("mostrarProductos").addEventListener("click", mostrarProductos);
document.getElementById("agregarProductos").addEventListener("click", agregarProductos);
document.getElementById("guardarProductos").addEventListener("click", guardarLocal);
document.getElementById("cargarLocalStorage").addEventListener("click", cargarLocal);
document.getElementById("infoNavegador").addEventListener("click", infoNavegador);
document.getElementById("limpiar").addEventListener("click", limpiar);

function cargarJSON() {
    fetch("productos.json")
        .then(respuesta => respuesta.json())
        .then(datos => {
            productos = [...productos, ...datos]; 
            productos.forEach((p, index) => p.id = index + 1);
            document.getElementById("resultado").innerHTML = "Productos cargados desde el archivo JSON";
            console.log("Datos cargados:", productos);
        })
        .catch(error => console.error("Error:", error));
}

function obtenerSiguienteId() {
    if (productos.length === 0) return 1;
    
    const ids = productos.map(p => p.id);
    return Math.max(...ids) + 1;
}

function mostrarProductos() {
    let texto = "";
    if (productos.length === 0) {
        texto = "La lista está vacía.";
    } else {
        productos.forEach(p => {
            texto += `ID: ${p.id} | Nombre: ${p.nombre} | Precio: $${p.precio}<br>`;
        });
    }
    document.getElementById("resultado").innerHTML = texto;
}

function agregarProductos(){
    let nombre = prompt("Ingrese nombre del producto");
    let precio = parseFloat(prompt("Ingrese precio"));

    if(nombre && !isNaN(precio)) {
        let nuevo = {
            id: obtenerSiguienteId(),
            nombre: nombre,
            precio: precio
        };
        productos.push(nuevo);
        alert("Producto agregado con éxito.");
    } else {
        alert("Datos inválidos");
    }
}

function guardarLocal() {
    localStorage.setItem("mis_productos", JSON.stringify(productos));
    document.getElementById("resultado").innerHTML = "Datos guardados de forma local.";
}

function cargarLocal(){
    const datosGuardados = localStorage.getItem("mis_productos"); 
    if (datosGuardados) {
        productos = JSON.parse(datosGuardados);
        document.getElementById("resultado").innerHTML = "Datos recuperados de LocalStorage.";
    } else {
        document.getElementById("resultado").innerHTML = "No hay datos previos guardados.";
    }
    mostrarProductos();
}

function infoNavegador() {
    const info = `
        <strong>Navegador:</strong> ${navigator.userAgent}<br>
        <strong>Idioma:</strong> ${navigator.language}<br>
        <strong>Resolución:</strong> ${window.screen.width}x${window.screen.height}
    `;
    document.getElementById("resultado").innerHTML = info;
}

function limpiar() {
    productos = [];
    localStorage.removeItem("mis_productos");
    document.getElementById("resultado").innerHTML = "Los datos han sido limpiados";
}