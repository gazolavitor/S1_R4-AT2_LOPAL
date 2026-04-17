altura = Number(prompt("Me informe sua altura por favor"));
if (isNaN(altura)) {
  alert("Verifique se você coclocou um número corretamente!");
}
if (altura >= 1.4) {
  alert("Acesso Permitido");
} else {
  alert("Acesso Negado");
}
