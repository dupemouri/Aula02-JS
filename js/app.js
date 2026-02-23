let primeiroNumero = parseInt(Math.random()*10000);
let segundoNumero = parseInt(Math.random()*500);
let resultado = primeiroNumero + segundoNumero
console.log(primeiroNumero, segundoNumero);
console.log(resultado);

//exibindo na página - para isso criamos uma variavel que recebe um elemento HTML
document.getElementById('elPrimeiroNumero').textContent = 
`Primeiro número sorteado = ${primeiroNumero}`;
document.getElementById('elSegundoNumero').textContent = 
`Segundo número sorteado = ${segundoNumero}`;
document.getElementById('resultadoSoma').textContent = 
`${primeiroNumero} + ${segundoNumero} = ${resultado}`