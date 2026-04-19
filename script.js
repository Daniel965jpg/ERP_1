// Escuchamos el evento de click desde fuera del HTML
document.addEventListener("DOMContentLoaded", function() {
    let botonAhorro = document.getElementById("btnCalcular");
    if (botonAhorro) {
        botonAhorro.addEventListener("click", calcularAhorro);
    }
});

// Funcion simple para calcular el dinero perdido y el ahorro realista
function calcularAhorro() {
    // Coger datos del usuario
    let empleados = document.getElementById("numEmpleados").value;
    let horas = document.getElementById("horasExcel").value;

    // 2. Comprobar que no esten vacios
    if (empleados == "" || horas == "" || empleados <= 0 || horas <= 0) {
        alert("Por favor, pon numeros validos.");
        return; 
    }

    // Variables de costes de la empresa
    let costeHora = 12; 
    let semanasMes = 4;
    
    // Variables de costes del ERP (El TCO realista)
    let costeLicenciaMes = 60; // Licencias mensuales de Odoo
    let costeMantenimientoAnual = 500; // Un pago estimado al año por formacion y soporte tecnico
    
    // Operaciones
    let gastoMensual = empleados * horas * semanasMes * costeHora;
    let ahorroMensual = gastoMensual - costeLicenciaMes;
    
    // Calculamos el año entero y le restamos ese gasto extra que has mencionado
    let ahorroAnualNeto = (ahorroMensual * 12) - costeMantenimientoAnual;

    // Meter los numeros en el HTML
    document.getElementById("resGasto").innerText = gastoMensual;
    document.getElementById("resCoste").innerText = costeLicenciaMes;
    document.getElementById("resExtras").innerText = costeMantenimientoAnual;
    document.getElementById("resAhorro").innerText = ahorroAnualNeto;

    // Hacer visible la caja
    document.getElementById("resultadoCalculadora").style.display = "block";
}