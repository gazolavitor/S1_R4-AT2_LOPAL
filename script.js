//arredonda na string o número para inteiro caso não seja. 
numero = parseInt(prompt("Digite qualquer número:"));
//isNaN: identifica se há uma letra no lugar onde deveria permanecer um número e caso não seja envia sinal verdadeiro
if (isNaN(numero)) {
  alert("Você não digitou um número corretamente.");
} else if (numero % 2 == 0) {
  alert("O número selecionado é par.");
} else {
  alert("O número selecionado é ímpar.");
}
