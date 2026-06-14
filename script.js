function confirmarAsistencia() {

    let telefono = "55768487";

    let mensaje =
        "👑 Hola, confirmo mi asistencia al Primer Cumpleaños de Sofía. 🎂🎉";

    let url =
        "https://wa.me/" +
        telefono +
        "?text=" +
        encodeURIComponent(mensaje);

    window.open(url, "_blank");
}