//Desafio DIO - Classificador de nivel de heroi

let nome = "Moises";
let qtdExperiencia = 10002;
let nivel;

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

console.log("O herói de nome **" + nome + "** está no nivel de **" + nivel + "**");