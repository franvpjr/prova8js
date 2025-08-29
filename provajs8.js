const aluno = {
  nome: "Francisco",
  notas: [8, 7, 9, 10],

 
  calcularMedia() {
    const soma = this.notas.reduce((total, nota) => total + nota, 0)
    return soma / this.notas.length
  }
}

const { nome } = aluno;
console.log("Nome do aluno:", nome)

const novasNotas = [...aluno.notas, 6]
console.log("Notas originais:", aluno.notas)
console.log("Notas atualizadas:", novasNotas)

console.log("Média do aluno:", aluno.calcularMedia())
