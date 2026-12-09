function calcularMedia(temperaturas){
    let soma = 0;
    for (let i = 0; i< temperaturas.length; i++){
        soma += temperaturas[i];
    }
    let media = soma / temperaturas.length;

    return media;
}

function contarDiasAcimaDe(temperaturas, limite){
    let qtdDias = 0;
    for (let i = 0; i < temperaturas.length; i++) {
        if (temperaturas[i] > limite) {
            qtdDias += 1;
    }
    }
    return qtdDias;
}

function maiorTemperatura(temperaturas) {
    let maiorNumero = temperaturas[0]; 

    for (let i = 0; i < temperaturas.length; i++) {
        if (temperaturas[i] > maiorNumero) {
            maiorNumero = temperaturas[i];
    }
    }
    return maiorNumero;
}
