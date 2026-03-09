const pantalla = document.querySelector(".screen");
const botones = document.querySelectorAll("input[type='button']");

let num1 = "";
let num2 = "";
let operador = "";


// BOTONES DE LA CALCULADORA
for (let i = 0; i < botones.length; i++) {

    botones[i].addEventListener("click", function () {

        let valor = botones[i].value;

        manejarEntrada(valor);

    });

}


// FUNCION PARA MANEJAR TODO
function manejarEntrada(valor){

    // LIMPIAR
    if (valor === "C") {
        pantalla.value = "";
        num1 = "";
        num2 = "";
        operador = "";
        return;
    }

    // OPERADORES
    if (valor === "+" || valor === "-" || valor === "*" || valor === "/") {
        operador = valor;
        pantalla.value += valor;
        return;
    }

    // IGUAL
    if (valor === "=") {
        calcular();
        return;
    }

    // NUMEROS Y PUNTO
    pantalla.value += valor;
}


// FUNCION CALCULAR
function calcular(){

    let partes = pantalla.value.split(operador);

    num1 = Number(partes[0]);
    num2 = Number(partes[1]);

    let resultado = 0;


    if (operador === "+"){
        resultado = num1 + num2;
    }
    else if (operador === "-"){
        resultado = num1 - num2;
    }
    else if (operador === "*"){
        resultado = num1 * num2;
    }
    else if (operador === "/"){
        resultado = num1 / num2;
    }


    if (resultado > 100000000){
        alert("Error. Numero demasiado grande");
        pantalla.value= "";
        return;
    }
    pantalla.value = resultado;
}



// CONTROL DEL TECLADO
document.addEventListener("keydown", function(event){

    let tecla = event.key;

    // NUMEROS
    if (tecla >= "0" && tecla <= "9"){
        manejarEntrada(tecla);
        return;
    }

    // OPERADORES
    if (tecla === "+" || tecla === "-" || tecla === "*" || tecla === "/"){
        manejarEntrada(tecla);
        return;
    }

    // DECIMAL
    if (tecla === "."){
        manejarEntrada(tecla);
        return;
    }

    // ENTER
    if (tecla === "Enter"){
        calcular();
        return;
    }

    // LIMPIAR
    if (tecla === "Escape"){
        manejarEntrada("C");
        return;
    }
    

});