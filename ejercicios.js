//1
function contrasenaValida(str) {
  return str === "2Fj(jjbFsuj" || str === "eoZiugBf&g9";
}
console.log(contrasenaValida("2Fj(jjbFsuj"));
console.log(contrasenaValida("eoZiugBf&g9"));
console.log(contrasenaValida("hola"));

//2
function calcularImpuestos(edad, ingresos) {
  if (edad >= 18 && ingresos >= 1000) {
    return ingresos * 0.40;
  }
return 0;
}
console.log(calcularImpuestos(20, 2000));
console.log(calcularImpuestos(15, 2000));

//3
function bmi(peso, altura) {
  var resultado = peso / (altura * altura);
  if (resultado < 18.5) return "Bajo de peso";
  if (resultado <= 24.9) return "Normal";
  if (resultado <= 29.9) return "Sobrepeso";
  return "Obeso";
}
console.log(bmi(50, 1.70));
console.log(bmi(70, 1.70));
console.log(bmi(85, 1.70));
console.log(bmi(100, 1.70));

//4
function imprimirArreglo(arr) {
for (var i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}
imprimirArreglo([1, 2, 3, 4, 5]);

//5
function likes(num) {
  if (num >= 1000000) return parseInt(num / 1000000) + "M";
  if (num >= 1000) return parseInt(num / 1000) + "K";
  return String(num);
}
console.log(likes(1400));
console.log(likes(34567));
console.log(likes(7456345));
console.log(likes(500));

//6
function fizzBuzz(num) {
  if (num % 3 === 0 && num % 5 === 0) return "fizzbuzz";
  if (num % 3 === 0) return "fizz";
  if (num % 5 === 0) return "buzz";
  return num;
}
console.log(fizzBuzz(15));
console.log(fizzBuzz(9));
console.log(fizzBuzz(10));
console.log(fizzBuzz(7));

//7
function contarRango(a, b) {
  var count = 0;
  for (var i = a + 1; i < b; i++) {
    count++;
  }
  return count;
}
console.log(contarRango(1, 5));

//8
function sumarRango(inicio, fin) {
  var suma = 0;
  for (var i = inicio; i <= fin; i++) {
    suma += i;
  }
  return suma;
}
console.log(sumarRango(1, 5));

//9
function numeroDeAes(str) {
  var count = 0;
  for (var i = 0; i < str.length; i++) {
    if (str[i] === "a") count++;
}
return count;
}
console.log(numeroDeAes("banana"));

//10
function numeroDeCaracteres(str, char) {
  var count = 0;
  for (var i = 0; i < str.length; i++) {
    if (str[i] === char) count++;
  }
  return count;
}
console.log(numeroDeCaracteres("1234567", "a"));

//11
function sumarArreglo(arr) {
var suma = 0;
  for (var i = 0; i < arr.length; i++) {
    suma += arr[i];
  }
  return suma;
}
console.log(sumarArreglo([1, 2, 3, 4, 5]));

//12
function multiplicarArreglo(arr) {
  var resultado = 1;
  for (var i = 0; i < arr.length; i++) {
    resultado *= arr[i];
  }
  return resultado;
}
console.log(multiplicarArreglo([1, 2, 3, 4, 5]));

//13
function removerCeros(arr) {
  var nuevo = [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) nuevo.push(arr[i]);
  }
  return nuevo;
}
console.log(removerCeros([1, 0, 2, 0, 3]));

//14
function sumarArregloRango(arr, inicio, fin) {
  var suma = 0;
  for (var i = inicio; i <= fin; i++) {
    suma += arr[i];
  }
  return suma;
}
console.log(sumarArregloRango([10, 20, 30, 40, 50], 1, 3));

//15
function transcribir(adn) {
  var arn = "";
  for (var i = 0; i < adn.length; i++) {
    if (adn[i] === "G") arn += "C";
    else if (adn[i] === "C") arn += "G";
    else if (adn[i] === "T") arn += "A";
    else if (adn[i] === "A") arn += "U";
  }
  return arn;
}
console.log(transcribir("GCTA"));

//16
function capitalizar(str) {
  return str[0].toUpperCase() + str.slice(1);
}
console.log(capitalizar("capitalizado"));

//17
function capitalizarPalabras(str) {
  var palabras = str.split(" ");
  var resultado = [];
  for (var i = 0; i < palabras.length; i++) {
    resultado.push(palabras[i][0].toUpperCase() + palabras[i].slice(1));
  }
  return resultado.join(" ");
}
console.log(capitalizarPalabras("yo ps"));

//18
function max(arr) {
  var maximo = arr[0];
  for (var i = 1; i < arr.length; i++) {
    if (arr[i] > maximo) maximo = arr[i];
  }
  return maximo;
}
console.log(max([3, 7, 1, 9, 4]));

//19
function min(arr) {
  var minimo = arr[0];
  for (var i = 1; i < arr.length; i++) {
    if (arr[i] < minimo) minimo = arr[i];
  }
  return minimo;
}
console.log(min([3, 7, 1, 9, 4]));

//20
function password(str) {
  var resultado = "";
  for (var i = 0; i < str.length; i++) {
    var c = str[i].toLowerCase();
    if (c === " ") continue;
    if (c === "a") c = "4";
    else if (c === "e") c = "3";
    else if (c === "i") c = "1";
    else if (c === "o") c = "0";
    resultado += c;
  }
  return resultado;
}
console.log(password("prueba"));

//21
function pares(arr) {
  var nuevo = [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) nuevo.push(arr[i]);
  }
  return nuevo;
}
console.log(pares([1, 2, 3, 4, 5, 6]));

//22
function posiciones(arr) {
  var pos = [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) pos.push(i);
  }
  return pos;
}
console.log(posiciones([1, 2, 3, 4, 5, 6]));

//23
function duplicar(arr) {
  var nuevo = [];
  for (var i = 0; i < arr.length; i++) {
    nuevo.push(arr[i] * 2);
  }
  return nuevo;
}
console.log(duplicar([1, 2, 3, 4, 5]));

//24
function empiezanConA(arr) {
  var nuevo = [];
  for (var i = 0; i < arr.length; i++) {
    var primera = arr[i][0].toLowerCase();
    if (primera === "a") nuevo.push(arr[i]);
  }
  return nuevo;
}
console.log(empiezanConA(["ana", "pedro", "Andrés", "luis", "alba"]));

//25
function terminanConS(arr) {
  var nuevo = [];
  for (var i = 0; i < arr.length; i++) {
    var ultima = arr[i][arr[i].length - 1].toLowerCase();
    if (ultima === "s") nuevo.push(arr[i]);
  }
  return nuevo;
}
console.log(terminanConS(["lunes", "martes", "miércoles", "jueves", "viernes"]));

//26
function imprimirMatriz(matriz) {
  for (var i = 0; i < matriz.length; i++) {
    for (var j = 0; j < matriz[i].length; j++) {
      console.log(matriz[i][j]);
    }
  }
}
imprimirMatriz([[1, 2], [3, 4], [5, 6]]);

//27
function numerosAPalabras(arr) {
  var palabras = ["cero","uno","dos","tres","cuatro",
                  "cinco","seis","siete","ocho","nueve"];
  var resultado = [];
  for (var i = 0; i < arr.length; i++) {
    resultado.push(palabras[arr[i]]);
  }
  return resultado;
}
console.log(numerosAPalabras([0, 1, 5, 9]));

//28
function palabrasANumeros(arr) {
  var nums = ["cero","uno","dos","tres","cuatro",
              "cinco","seis","siete","ocho","nueve"];
  var resultado = [];
  for (var i = 0; i < arr.length; i++) {
    var idx = nums.indexOf(arr[i]);
    resultado.push(idx !== -1 ? idx : -1);
  }
  return resultado;
}
console.log(palabrasANumeros(["uno", "cinco", "nueve", "hola"]));

//29
function numAsteriscos(arr) {
  var count = 0;
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] === "*") count++;
  }
  return count;
}
console.log(numAsteriscos(["*", "a", "*", "b", "*"]));

//30
function numAsteriscosMat(matriz) {
  var count = 0;
  for (var i = 0; i < matriz.length; i++) {
    for (var j = 0; j < matriz[i].length; j++) {
      if (matriz[i][j] === "*") count++;
    }
  }
  return count;
}
console.log(numAsteriscosMat([["*", "a"], ["b", "*"], ["*", "*"]]));