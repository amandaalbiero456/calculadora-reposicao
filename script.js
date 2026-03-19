function calcular(){

let consumo = document.getElementById("consumo").value;
let leadtime = document.getElementById("leadtime").value;
let seguranca = document.getElementById("seguranca").value;

let reposicao = (consumo * leadtime) + parseInt(seguranca);

document.getElementById("resultado").innerText =
"Ponto de reposição: " + reposicao;

}