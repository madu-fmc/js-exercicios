const alunos = [
  { nome: "Ana", nota: 8, faltas: 2 },
  { nome: "Bruno", nota: 5, faltas: 6 },
  { nome: "Carla", nota: 9, faltas: 0 },
  { nome: "Diego", nota: 6, faltas: 1 },
  { nome: "Elisa", nota: 7, faltas: 9 },
  { nome: "Felipe", nota: 4, faltas: 3 },
];

function gerarBoletim(){
    let aprovados = 0;
    for (i = 0; i < alunos.length; i++){
        if(alunos[i].nota >= 6 && alunos[i].faltas <= 5){
            aprovados += 1;
        }
    }

    alert(
        `
Boletim da turma
Total de alunos: ${alunos.length}
Média da turma: 
Aprovados: ${aprovados}
Reprovados: 
Melhor aluno: `
    )
}