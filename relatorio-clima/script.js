const temperaturas = [28, 31, 25, 33, 30, 27, 36];
let media = 0;
let soma = 0;
let qtdDias = 0;
let maiorTemperatura = 0;

for (let i = 0; i < temperaturas.length; i++) {
  soma += temperaturas[i];

  if (temperaturas[i] > 30) {
    qtdDias += 1;
  }

  if (temperaturas[i] > maiorTemperatura) {
    maiorTemperatura = temperaturas[i];
  }
}

media = soma / temperaturas.length;


//maneira 1
  alert("Relatório da semana\n" +
    "Média: " + media.toFixed(2) + "\n" +
    "Quantidade de dias maior que 30°: " + qtdDias + "\n" +
    "A maior temperatura é: " + maiorTemperatura);
//maneira 2 -- melhor
    alert(`Relatório da semana
Média da semana: ${media.toFixed(2)}
Dias acima de 30°: ${qtdDias}
Maior temperatura: ${maiorTemperatura}°`)


