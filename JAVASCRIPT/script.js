function s1() {
    let sis = parseInt(prompt("Ingrese presion sistolica:"));
    let dias = parseInt(prompt("Ingrese presion diastolica:"));
    let c = "";
    if (sis < 120 && dias < 80) {
        c = "Normal";
    } else if (sis >= 120 && sis <= 129 && dias < 80) {
        c = "Elevada";
    } else if ((sis >= 130 && sis <= 139) || (dias >= 80 && dias <= 89)) {
        c = "Hipertension grado 1";
    } else if (sis >= 140 || dias >= 90) {
        c = "Hipertension grado 2";
    } else {
        c = "Datos no validos";
    }
    document.getElementById("salida").innerHTML =
        "<h3>Presion Arterial</h3>" +
        "Sistolica: " + sis + "<br>" +
        "Diastolica: " + dias + "<br>" +
        "Clasificacion: " + c;
}

function s2() {
    let n = parseInt(prompt("¿Cuantos pacientes?"));
    let suma = 0;
    for (let i = 1; i <= n; i++) {
        let t = parseFloat(prompt("Temperatura del paciente " + i + ":"));
        suma += t;
    }
    let prom = suma / n;
    document.getElementById("salida").innerHTML =
        "<h3>Temperaturas</h3>" +
        "Promedio: " + prom.toFixed(2) + " °C";
}

function s3() {
    let temp = parseFloat(prompt("Ingrese temperatura (0 para terminar):"));
    let cont = 0;
    while (temp !== 0) {
        if (temp >= 38) cont++;
        temp = parseFloat(prompt("Ingrese temperatura (0 para terminar):"));
    }
    document.getElementById("salida").innerHTML =
        "<h3>Pacientes con fiebre</h3>" +
        "Total ≥ 38°C: " + cont;
}

function s4() {
    let cod = parseInt(prompt("Ingrese codigo TRIAGE (1-4):"));
    let triage = "";
    switch (cod) {
        case 1: triage = "Rojo (Emergencia)"; break;
        case 2: triage = "Amarillo (Urgente)"; break;
        case 3: triage = "Verde (No urgente)"; break;
        case 4: triage = "Azul (Consulta general)"; break;
        default: triage = "Codigo invalido";
    }
    document.getElementById("salida").innerHTML =
        "<h3>TRIAGE</h3>" +
        "Categoria: " + triage;
}

function s5() {
    let resp;
    let spo2;
    do {
        spo2 = parseInt(prompt("Ingrese saturacion SpO2 (%):"));
        if (spo2 < 92) {
            alert(" ALERTA: Saturación baja");
        }
        resp = prompt("¿Desea continuar? (si/no)");
    } while (resp.toLowerCase() === "si");
    document.getElementById("salida").innerHTML =
        "<h3>Saturacion SpO2</h3>" +
        "Mediciones finalizadas";
}
