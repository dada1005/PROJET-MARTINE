"use strict";
// récupérer les boutons dans html
let inputNombre1 = document.getElementById("idNombre1");
let inputNombre2 = document.getElementById("idNombre2");
let divVide = document.getElementById("idVide");
let inputResultat = document.getElementById("idResultat");
let btnMultiplication = document.getElementById("idMul");
let btnAddition = document.getElementById("idAdd");
let btnDivision = document.getElementById("idDiv");
let btnSoustraction = document.getElementById("idSous");
let btnCalculer = document.getElementById("idCalculer");
let btnRaz = document.getElementById("idRaz");


// abonnement des boutons des opérations dans la div vide
btnMultiplication.addEventListener("click", function () {
    divVide.innerText = "X";
});

btnAddition.addEventListener("click", function () {
    divVide.innerText = "+";
});

btnDivision.addEventListener("click", function () {
    divVide.innerText = "/";
});
btnSoustraction.addEventListener("click", function () {
    divVide.innerText = "-";
});


// abonnnement du bouton calculer
btnCalculer.addEventListener("click", function () {

//afficher le résultat
    let operation =  divVide.innerText;

    switch (operation) {
        case "+":
            inputResultat.value = Number(inputNombre1.value) + Number(inputNombre2.value);
            break;
        case "X":
            inputResultat.value = Number(inputNombre1.value) * Number(inputNombre2.value);
            break;
         case "/":
            inputResultat.value = Number(inputNombre1.value) / Number(inputNombre2.value);
            break;

         case "-":
            inputResultat.value = Number(inputNombre1.value) - Number(inputNombre2.value);
            break;
    }

});

btnRaz.addEventListener("click", function () {
    inputNombre1.value = "";
    btnVide.innerText = "";
    inputNombre2.value = "";
    inputResultat.value = "";
});




