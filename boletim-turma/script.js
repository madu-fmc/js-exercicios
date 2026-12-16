const alunos = [
  { nome: "Ana", nota: 8, faltas: 2 },
  { nome: "Bruno", nota: 5, faltas: 6 },
  { nome: "Carla", nota: 9, faltas: 0 },
  { nome: "Diego", nota: 6, faltas: 1 },
  { nome: "Elisa", nota: 7, faltas: 9 },
  { nome: "Felipe", nota: 4, faltas: 3 },
];

function gerarBoletim() {
  let aprovados = 0;
  let reprovados = 0;
  let media = calcularMedia(alunos);
  let melhoraln = melhorALuno(alunos);

  for (let i = 0; i < alunos.length; i++) {
    if (alunos[i].nota >= 6 && alunos[i].faltas <= 5) {
      aprovados += 1;
    } else {
      reprovados += 1;
    }
  }

  function calcularMedia(alunos) {
    let soma = 0;
    for (let i = 0; i < alunos.length; i++) {
      soma += alunos[i].nota;
    }
    let media = soma / alunos.length;
    return media;
  }

  function melhorALuno(alunos) {
    let maiorNota = 0;
    let melhor = ""; 

    for (let i = 0; i < alunos.length; i++) {
      if (alunos[i].nota > maiorNota) {
        maiorNota = alunos[i].nota;
        melhor = alunos[i].nome;
      }
    }
    return melhor; 
  }

  alert(
    `Boletim da turma
Total de alunos: ${alunos.length}
Média da turma: ${media.toFixed(1)}
Aprovados: ${aprovados}
Reprovados: ${reprovados}
Melhor aluno: ${melhoraln}`
  );
}


