alert('Boas vindas ao jogo do número secreto');
let numeroSecreto = 26;
console.log(numeroSecreto)
let chute = prompt('Escolha um número entre 1 e 10');

if (chute == numeroSecreto) {
    alert(`Parabéns, Você descobriu o número secreto que é ${numeroSecreto}`);
} else {

    alert('Infelizmente, você errou!!')
}