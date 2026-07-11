//=====================================================
// CONEXÃO ESPACIAL DA COPA
// SCRIPT.JS
//=====================================================

//-----------------------------------------------------
// ELEMENTOS HTML
//-----------------------------------------------------

const mensagem = document.getElementById("mensagem");
const mensagemRecebida = document.getElementById("mensagemRecebida");
const mensagemViajando = document.getElementById("mensagemViajando");

const sinal = document.getElementById("sinal");

const estadio = document.getElementById("estadio");
const satelite = document.getElementById("satelite");
const casa = document.getElementById("casa");

const status = document.getElementById("status");
const distancia = document.getElementById("distancia");
const tempo = document.getElementById("tempo");
const progresso = document.getElementById("progresso");

//-----------------------------------------------------
// VARIÁVEIS
//-----------------------------------------------------

let cronometro = null;
let tempoAtual = 0;

let distanciaAtual = 0;

let animacao = null;

//-----------------------------------------------------
// CRONÔMETRO
//-----------------------------------------------------

function iniciarCronometro(){

    clearInterval(cronometro);

    tempoAtual = 0;

    cronometro = setInterval(()=>{

        tempoAtual += 0.01;

        tempo.innerHTML = tempoAtual.toFixed(2) + " s";

    },10);

}

function pararCronometro(){

    clearInterval(cronometro);

}
//-----------------------------------------------------
// RESET
//-----------------------------------------------------

function resetar(){

    pararCronometro();

    if(animacao){

        cancelAnimationFrame(animacao);

    }

    tempoAtual = 0;

    distanciaAtual = 0;

    tempo.innerHTML = "0.00 s";

    distancia.innerHTML = "Distância: 0 km";

    progresso.style.width = "0%";

    status.innerHTML = "Preparando transmissão...";

    mensagemRecebida.innerHTML = "...";

    sinal.style.display = "none";

    mensagemViajando.style.display = "none";

}
//-----------------------------------------------------
// PEGAR CENTRO DOS ELEMENTOS
//-----------------------------------------------------

function centro(elemento){

    const universo = document
        .querySelector(".universo");

    const universoRect =
        universo.getBoundingClientRect();

    const rect =
        elemento.getBoundingClientRect();

    return{

        x:
        rect.left -
        universoRect.left +
        rect.width/2,

        y:
        rect.top -
        universoRect.top +
        rect.height/2

    };

}
//-----------------------------------------------------
// ENVIAR MENSAGEM
//-----------------------------------------------------

function enviarMensagem(){

    if(mensagem.value.trim()==""){

        alert("Digite uma mensagem.");

        return;

    }

    resetar();

    mensagemViajando.innerHTML =

    `
    <div class="pacote">

        📦 ${mensagem.value}

    </div>
    `;

    mensagemViajando.style.display = "block";

    sinal.style.display = "block";

    iniciarCronometro();

    status.innerHTML =

    "📡 Estádio enviando o sinal...";

    subirParaSatelite();

}
//-----------------------------------------------------
// IR PARA A SIMULAÇÃO
//-----------------------------------------------------

function irSimulacao(){

    document

    .getElementById("simulacao")

    .scrollIntoView({

        behavior:"smooth"

    });

}
//=====================================================
// ESTÁDIO → SATÉLITE
//=====================================================

function subirParaSatelite(){

    const inicio = centro(estadio);
    const fim = centro(satelite);

    let progressoAnimacao = 0;

    sinal.style.left = inicio.x + "px";
    sinal.style.top = inicio.y + "px";

    mensagemViajando.style.left = (inicio.x + 20) + "px";
    mensagemViajando.style.top = (inicio.y - 15) + "px";

    distanciaAtual = 0;

    atualizarEtapa(1);

    mover();

    function mover(){

        progressoAnimacao += 0.008;

        if(progressoAnimacao > 1){

            progressoAnimacao = 1;

        }

        const x =
            inicio.x +
            (fim.x - inicio.x) * progressoAnimacao;

        const y =
            inicio.y +
            (fim.y - inicio.y) * progressoAnimacao;

        sinal.style.left = x + "px";
        sinal.style.top = y + "px";

        mensagemViajando.style.left =
            (x + 18) + "px";

        mensagemViajando.style.top =
            (y - 15) + "px";

        distanciaAtual = Math.round(36000 * progressoAnimacao);

        distancia.innerHTML =
            "Distância: " +
            distanciaAtual.toLocaleString("pt-BR") +
            " km";

        progresso.style.width =
            (distanciaAtual / 72000) * 100 + "%";

        if(progressoAnimacao < 1){

            animacao =
                requestAnimationFrame(mover);

        }
        else{

            status.innerHTML =
                "🛰️ Satélite recebeu o sinal";

            atualizarEtapa(2);

            setTimeout(()=>{

                descerParaCasa();

            },1000);

        }

    }

}
//=====================================================
// ETAPAS
//=====================================================

function atualizarEtapa(numero){

    for(let i=1;i<=4;i++){

        const etapa =
            document.getElementById("e"+i);

        if(!etapa)
            continue;

        etapa.classList.remove("ativa");
        etapa.classList.remove("concluida");

        if(i<numero){

            etapa.classList.add("concluida");

        }

    }

    const atual =
        document.getElementById("e"+numero);

    if(atual){

        atual.classList.add("ativa");

    }

}
//=====================================================
// SATÉLITE → CASA
//=====================================================

function descerParaCasa(){

    const inicio = centro(satelite);
    const fim = centro(casa);

    let progressoAnimacao = 0;

    status.innerHTML =
    "🛰️ Retransmitindo para a Terra...";

    mover();

    function mover(){

        progressoAnimacao += 0.008;

        if(progressoAnimacao > 1){

            progressoAnimacao = 1;

        }

        const x =
            inicio.x +
            (fim.x - inicio.x) * progressoAnimacao;

        const y =
            inicio.y +
            (fim.y - inicio.y) * progressoAnimacao;

        sinal.style.left = x + "px";
        sinal.style.top = y + "px";

        mensagemViajando.style.left =
        (x + 18) + "px";

        mensagemViajando.style.top =
        (y - 15) + "px";

        distanciaAtual =
        36000 + Math.round(36000 * progressoAnimacao);

        distancia.innerHTML =
        "Distância: " +
        distanciaAtual.toLocaleString("pt-BR") +
        " km";

        progresso.style.width =
        (distanciaAtual / 72000) * 100 + "%";

        if(progressoAnimacao < 1){

            animacao =
            requestAnimationFrame(mover);

        }
        else{

            finalizarTransmissao();

        }

    }

}
//=====================================================
// FINAL DA TRANSMISSÃO
//=====================================================

function finalizarTransmissao(){

    pararCronometro();

    tempo.innerHTML = "0.24 s";

    progresso.style.width = "100%";

    distancia.innerHTML =
    "Distância: 72.000 km";

    status.innerHTML =
    "📺 Mensagem recebida!";

    atualizarEtapa(4);

    sinal.style.display = "none";

    mensagemViajando.style.display = "none";

    mensagemRecebida.innerHTML =

    `
    <div class="pacote">

        📺 ${mensagem.value}

    </div>

    <br>

    <strong>

        O sinal percorreu aproximadamente
        72.000 km em cerca de 0,24 segundos.

    </strong>

    `;

}
//=====================================================
// NOVA SIMULAÇÃO
//=====================================================

function novaSimulacao(){

    resetar();

    mensagem.value = "";

    atualizarEtapa(0);

}
//=====================================================
// DESAFIO DOS 0,24 SEGUNDOS
//=====================================================

let tempoDesafio = 0;
let cronometroDesafio = null;

function iniciarDesafio(){

    clearInterval(cronometroDesafio);

    tempoDesafio = 0;

    document.getElementById("visorCronometro").innerHTML =
    "0.00 s";

    document.getElementById("resultadoDesafio").innerHTML =
    "⏱️ Cronômetro iniciado...";

    cronometroDesafio = setInterval(()=>{

        tempoDesafio += 0.01;

        document.getElementById("visorCronometro").innerHTML =
        tempoDesafio.toFixed(2) + " s";

    },10);

}
function pararDesafio(){

    clearInterval(cronometroDesafio);

    const diferenca = Math.abs(tempoDesafio - 0.24);

    let mensagemResultado="";

    if(diferenca <= 0.01){

        mensagemResultado =
        "🏆 PERFEITO! Você acertou os 0,24 s!";

    }
    else if(diferenca <= 0.03){

        mensagemResultado =
        "👏 Muito perto! Excelente!";

    }
    else if(tempoDesafio < 0.24){

        mensagemResultado =
        "⌛ Você parou antes do tempo.";

    }
    else{

        mensagemResultado =
        "⌛ Você parou depois do tempo.";

    }

    document.getElementById("resultadoDesafio").innerHTML =
    mensagemResultado;

}
//=====================================================
// EVENTOS DOS BOTÕES
//=====================================================

const btnIniciar =
document.getElementById("btnIniciar");

const btnParar =
document.getElementById("btnParar");

if(btnIniciar){

    btnIniciar.addEventListener(

        "click",

        iniciarDesafio

    );

}

if(btnParar){

    btnParar.addEventListener(

        "click",

        pararDesafio

    );

}
//=====================================================
// INICIALIZAÇÃO DA PÁGINA
//=====================================================

window.onload = function(){

    resetar();

    atualizarEtapa(0);

    status.innerHTML =
    "Digite uma mensagem para iniciar a transmissão.";

};