// =============================
// CALCULADORA PRINCIPAL
// =============================

function adicionar(valor){

  let display = document.getElementById("display");

  if(valor === ","){
    valor = ".";
  }

  display.value += valor;
}

// limpar
function limpar(){
  document.getElementById("display").value = "";
}

// apagar
function apagar(){

  let display = document.getElementById("display");

  display.value =
    display.value.slice(0,-1);
}

// calcular
function calcular(){

  let display = document.getElementById("display");

  let expressao = display.value;

  try{

    // porcentagem inteligente
    expressao = expressao.replace(
      /(\d+(\.\d+)?)\s*([\+\-\*\/])\s*(\d+(\.\d+)?)%/g,

      (match, num1, _, operador, num2) => {

        num1 = parseFloat(num1);
        num2 = parseFloat(num2);

        if(operador === "+"){
          return num1 + (num1 * num2 / 100);
        }

        if(operador === "-"){
          return num1 - (num1 * num2 / 100);
        }

        if(operador === "*"){
          return num1 * (num2 / 100);
        }

        if(operador === "/"){
          return num1 / (num2 / 100);
        }
        
        if(operador === "%"){
          return num2 * (num1 / 100);
        }
        

      }
    );

    // 50%
    expressao = expressao.replace(
      /(\d+(\.\d+)?)%/g,

      (match, num) => {
        return parseFloat(num) / 100;
      }
    );

    let resultado = eval(expressao);

    display.value = resultado;

  }catch{

    display.value = "Erro";

  }

}

// teclado
document.addEventListener("keydown", ({key}) => {

  if(/^\d$/.test(key)){
    adicionar(key);
  }

  if(["+","-","*","/"].includes(key)){
    adicionar(key);
  }

  if(key === ","){
    adicionar(".");
  }

  if(key === "%"){
    adicionar("%");
  }

  if(key === "Enter"){
    calcular();
  }

  if(key === "Backspace"){
    apagar();
  }

  if(key === "Escape"){
    limpar();
  }

});

// =============================
// PORCENTAGEM
// =============================

function calcularPorcentagem(){

  let quantia =
    parseFloat(
      document.getElementById("quantia").value
    );

  let porcentagem =
    parseFloat(
      document
        .getElementById("porcentagem")
        .value
    );

  let tipo =
    document.getElementById("tipo").value;

  let resultadoEl =
    document.getElementById("resultado");

  if(isNaN(quantia) || isNaN(porcentagem)){

    resultadoEl.innerText =
      "Preencha os campos corretamente";

    return;
  }

  let resposta;

  if(tipo === "parte"){
    resposta =
      (quantia * porcentagem) / 100;
  }

  if(tipo === "aumento"){
    resposta =
      quantia +
      (quantia * porcentagem / 100);
  }

  if(tipo === "desconto"){
    resposta =
      quantia -
      (quantia * porcentagem / 100);
  }

  resultadoEl.innerText =
    "Resultado: " + resposta.toFixed(2);

}

// =============================
// BLOCO DE NOTAS
// =============================

const textarea =
  document.getElementById("notas");

// carregar notas
textarea.value =
  localStorage.getItem("blocoNotas") || "";

// salvar automático
textarea.addEventListener("input", () => {

  localStorage.setItem(
    "blocoNotas",
    textarea.value
  );

});
