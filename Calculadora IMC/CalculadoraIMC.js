/* inicio */
function calcularIMC() {
let peso = Number(document.getElementById('peso').value);
let altura = Number(document.getElementById('altura').value);


/* Processamento */
let imc = peso / (altura * altura);

/* Final */
document.getElementById('resultado').textContent = "Seu IMC é: " + imc.toFixed(2);

}