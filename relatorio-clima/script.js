const temperaturas = [28, 31, 25, 33, 30, 27, 36];
let limite= 10;
let media =  calcularMedia(temperaturas);
let qtdDias = contarDiasAcimaDe(temperaturas, limite);
let maiorNumero= maiorTemperatura(temperaturas);

//maneira 1
  alert("Relatório da semana\n" +
    "Média: " + media.toFixed(2) + "\n" +
    "Quantidade de dias maior que " + limite + "°: " + qtdDias + "\n" +
    "A maior temperatura é: " + maiorNumero);
//maneira 2 -- melhor
    alert(`Relatório da semana
Média da semana: ${media.toFixed(2)}
Dias acima de ${limite}°: ${qtdDias}
Maior temperatura: ${maiorNumero}°`)

//------------------Listar itens em ordem decrescente----------------------
//let numeros = [1,2,3,4,5,6,7,8];

//for (let i = numeros.length - 1; i >= 0; i--) {
//  console.log(numeros[i]);
//}

