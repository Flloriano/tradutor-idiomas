/*
LÓGICA DE PROGRAMAÇÃO

ALGORITMO

JAVASCRIPT
- vARIÁVEIS
- FUNÇÕES
- COMO MANIPULAR A DOM (Comunicação entre HTML e JS)


[] Saber quando botão foi clicado
[] pegar o texto]

// JAVASCRIPT - scripts
// HTML - document
// QuerySelector - Server para procurar alguem no HTML



*/


let inputTexto = document.querySelector(".input-texto");
let traducao = document.querySelector(".traducao");
let idioma = document.querySelector(".idioma");

async function traduzir(){

    let endereco = "https://api.mymemory.translated.net/get?q=" 
    + inputTexto.value 
    + "&langpair=pt-BR|" 
    + idioma.value

    let resposta = await fetch(endereco)

    let dados = await resposta.json()

    traducao.innerHTML = dados.responseData.translatedText
    
}



function ouvirVoz(){

    //ferramenta de trancrição de audio
   let voz = window.webkitSpeechRecognition

    // Deixar a ferramenta pronta para uso
   let reconhecimentoVoz = new voz()

    // Configurando a ferramenta    
   reconhecimentoVoz.lang = "pt-BR"

   // Avisar quando terminar de transcrever a ouvir
   reconhecimentoVoz.onresult = (evento) => {
      let  textoTranscricao = evento.results[0][0].transcript
      inputTexto.textContent = textoTranscricao
      console.log(textoTranscricao)
   }

   reconhecimentoVoz.start()
}

