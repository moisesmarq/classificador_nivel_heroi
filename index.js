//Desafio DIO - Classificador de nivel de heroi

const prompt = require('prompt-sync')();

let nivel;
let continuar = true;

while (continuar) {
    let nome = prompt("Digite o nome do heroi: ");
    let qtdExperiencia = prompt("Digite o nivel de experiencia do heroi: ");
   
    if (qtdExperiencia <= 1000) {
        nivel = "Ferro";
    } else if (qtdExperiencia > 1000 && qtdExperiencia <= 2000){
        nivel = "Bronze"
    } else if (qtdExperiencia > 2000 && qtdExperiencia <= 5000){
        nivel = "Prata"
    } else if (qtdExperiencia > 5000 && qtdExperiencia <= 7000){
        nivel = "Ouro"
    } else if (qtdExperiencia > 7000 && qtdExperiencia <= 8000){
        nivel = "Platina"
    } else if (qtdExperiencia > 8000 && qtdExperiencia <= 9000){
        nivel = "Ascendente"
    } else if (qtdExperiencia > 9000 && qtdExperiencia<= 10000){
        nivel = "Imortal"
    } else {
        nivel = "Radiante "
    }


    console.log("\n O herói de nome **" + nome + "** está no nivel de **" + nivel + "** \n");
    let teste = prompt("Deseja testar outro heroi? Digite 'S' ou 'N': ");
    console.log("\n");

    if (teste == "N" || teste == "n") {
        continuar = false;
    }

}