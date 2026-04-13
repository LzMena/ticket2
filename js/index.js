function validarRetiro() {
    let balance = parseFloat(document.getElementById("balance").value);
    let withdrawAmount = parseFloat(document.getElementById("withdrawAmount").value);

    let status = "";

    if (balance < 0) {
        status = "bloqueado";
    } else if (withdrawAmount > balance) {
        status = "denegado";
    } else {
        status = "aprobado";
    }

    document.getElementById("resultado").innerText =
        "Estado: " + status;
}