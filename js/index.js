"use strict";
// récupérer les boutons dans html
let inputNombre1 = document.getElementById("idNombre1");
let inputNombre2 = document.getElementById("idNombre2");
let btnVide = document.getElementById("idVide");
let inputResultat = document.getElementById("idResultat");
let btnMultiplication = document.getElementById("idMul");
let btnAddition = document.getElementById("idAdd");
let btnDivision = document.getElementById("idDiv");
let btnSoustraction = document.getElementById("idSous");
let btnCalculer = document.getElementById("idCalculer");
let btnRaz = document.getElementById("idRaz");


// abonnement des boutons des opérations
btnMultiplication.addEventListener("click", function () {
    btnVide.innerText = "X";
});

btnAddition.addEventListener("click", function () {
    btnVide.innerText = "+";
});

btnDivision.addEventListener("click", function () {
    btnVide.innerText = "/";
});
btnSoustraction.addEventListener("click", function () {
    btnVide.innerText = "-";
});


// abonnnement du bouton calculer
btnCalculer.addEventListener("click", function(){
    inputResultat.value = Number(inputNombre1.value) + Number(inputNombre2.value);

});

btnRaz.addEventListener("click", function(){
    inputNombre1.value = 0;
});
btnRaz.addEventListener("click", function(){
    btnVide.innerText = "";
});
btnRaz.addEventListener("click", function(){
    inputNombre2.value = 0;
});
btnRaz.addEventListener("click", function(){
    inputResultat.value = 0;
})



