function verificarIdade(idade) {
    idade = Number(idade);
    let votar = false;
    if(idade >= 16) {
        votar = true;
    }
    return votar;
}

function podeVotar(nome, sobrenome, idade) {
    const votar = verificarIdade(idade);
    if(votar) {
        alert(nome + " " + sobrenome + " pode votar");
    } else {
        alert(nome + " " + sobrenome + "não pode votar");
    }
}

function checarNumero(numeroDigitado, numeroSecreto) {
    if (numeroDigitado < 1 || isNaN(numeroDigitado)) {
        alert("Número inválido! Tente novamente.");
        return false;
    } else if (numeroSecreto == numeroDigitado) {
        alert("Parabéns, você acertou");
        return true;
    } else if (numeroSecreto < numeroDigitado) {
        alert("É menor!");
        return false;
    } else if (numeroSecreto > numeroDigitado) {
        alert("É maior!");
        return false;
    }
}

function desejarBoaSorte(nome) {
    alert("Boa sorte, " + nome);
}

function gerarNumeroSecreto(faixa = 10) { //o igual a 10 é se eu nn passar nenhum valor
    return parseInt(Math.random()*faixa) + 1 //somei 1 pois nn qro 0 e o ngc
    //  gera de 0 a 9 e multipliquei por 10 pq ele so gera de 0 a 1
    // dps mudei pra faixa p esolher o numero no script
}