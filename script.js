let valorDaCompra, valorDescontado, cashBack;
valorDaCompra = Number(prompt("Me informe o valor da sua compra:"));
if (isNaN(valorDaCompra)) {
  alert("Você não inseriu um número.");
} else if (valorDaCompra >= 150) {
  valorDescontado = valorDaCompra - (valorDaCompra * 2) / 100;
  alert(
    `Sua compra ultrapassou o valor de 150 reais agora ele será descontado em ${((valorDaCompra * 2) / 100).toFixed(2)} e terá o novo valor de ${valorDescontado.toFixed(2)}`,
  );
} else {
  cashBack = (valorDaCompra * 2) / 100;
  alert(
    `Sua compra teve o valor de ${valorDaCompra.toFixed(2)} que é abaixo de 150, portanto você receberá um cashback de ${cashBack.toFixed(2)} `,
  );
}
