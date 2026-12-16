let produtos = ["Produto 01", "Produto 02", "Produto 03"];

for (let i= 0; i < 3; i++){
    alert(produtos[i])
}

const alunos = [
  { nome: "Ana", nota: 8, faltas: 2 },
  { nome: "Bruno", nota: 5, faltas: 6 },
  { nome: "Carla", nota: 9, faltas: 0 },
  { nome: "Diego", nota: 6, faltas: 1 },
  { nome: "Elisa", nota: 7, faltas: 9 },
  { nome: "Felipe", nota: 4, faltas: 3 },
];

function calcularMedia(listaAlunos) {
  let soma = 0;
  for (let i = 0; i < listaAlunos.length; i++) {
    // Correção: acessando a propriedade .nota do objeto
    soma += listaAlunos[i].nota;
  }
  return soma / listaAlunos.length;
}

function encontrarMelhorAluno(listaAlunos) {
  let melhor = listaAlunos[0]; // Começa assumindo que o primeiro é o melhor

  for (let i = 1; i < listaAlunos.length; i++) {
    if (listaAlunos[i].nota > melhor.nota) {
      melhor = listaAlunos[i];
    }
  }
  return melhor.nome;
}

function gerarBoletim() {
  let aprovados = 0;
  let reprovados = 0;

  // Boa prática: usar 'let' antes do 'i' para não criar variável global
  for (let i = 0; i < alunos.length; i++) {
    if (alunos[i].nota >= 6 && alunos[i].faltas <= 5) {
      aprovados += 1;
    } else {
      reprovados += 1;
    }
  }

  const mediaTurma = calcularMedia(alunos).toFixed(1); // .toFixed(1) deixa com 1 casa decimal
  const melhorAluno = encontrarMelhorAluno(alunos);

  alert(
    `Boletim da turma\n` +
    `Total de alunos: ${alunos.length}\n` +
    `Média da turma: ${mediaTurma}\n` +
    `Aprovados: ${aprovados}\n` +
    `Reprovados: ${reprovados}\n` +
    `Melhor aluno: ${melhorAluno}`
  );
}

// Não esqueça de chamar a função para ela executar:
gerarBoletim();
