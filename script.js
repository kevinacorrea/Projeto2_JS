let lista = [];

document.getElementById("cadastrar").addEventListener("click", function() {
    let nome = document.getElementById("nomeAluno").value;

    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);

    if (nome === "" || nota1 === "" || nota2 === "" || nota1 > 10 || nota2 > 10 || nota1 < 0 || nota2 < 0) {
        alert('Preencha o nome e as notas corretamente');
    } else {
        let aluno = {
            nome: nome,
            media: (nota1 + nota2) / 2 
        };
        lista.push(aluno);
        alert('Aluno ' + nome + ' cadastrado com sucesso');
    }

   
    document.getElementById('nomeAluno').value = '';
    document.getElementById('nota1').value = '';
    document.getElementById('nota2').value = '';
    document.getElementById('nomeAluno').focus();

    Listar()
    ranking()
});

function Listar() {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; 


   
    lista.forEach((aluno) => {
        let status;
        if(aluno.media >= 7){
            status = "Aprovado"
        }else{
            status = "Reprovado"
        }
        resultado.innerHTML += "Aluno: " + aluno.nome + " | Média: " + aluno.media + "| Status: " + status + "<br>";
    });
}

function ranking(){
    let resultadoRanking = document.getElementById("ranking");
    resultadoRanking.innerHTML = "";

    let ranking = [];

    lista.forEach((aluno) => {
        if(aluno.media === 10){
            ranking.push(aluno);
        }
    });

    ranking.forEach((aluno) => {
        resultadoRanking.innerHTML += "Aluno: " + aluno.nome + " | Média: " + aluno.media + "<br>";
    });
}