//PEGANDO ELEMENTOS
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//CAPTURANDO O EVENTO SE SUBMIT
formDados.addEventListener('submit', (evt) =>
{
    // QUEBRA O PADRÃO DO SUBMIT DO FORMULÁRIO
    // NÃO LIMPA OS INPUTS E NEM ATUALIZA A TELA
    evt.preventDefault()

    //CRIA UM OBJETO FORM NO JAVASCRIPT
    // | ELEMENTO.NOME | ELEMENTO.ALTURA | ELEMENTO.PESO |
    const form_num = new FormData(formDados)

    let nome = form_num.get('nome')
    let peso = parseFloat(form_num.get('peso'))
    let altura = parseFloat(form_num.get('altura'))
                 
    let imc = peso / (altura * altura)

    let faixa_risco = ''

    if (imc <20){
        faixa_risco = 'abaixo do peso'
    }else if(imc <= 25){
        faixa_risco = 'normal'
    }else if(imc<= 30){
        faixa_risco = 'excesso de peso'
    }else if(imc<= 35){
        faixa_risco = 'obesidade'
    }else {
        faixa_risco = 'obesidade mórbida'
    }



    divResultado.innerHTML = `${nome}, seu imc é ${imc.toFixed(2).replace(".",",")}, sua faixa de risco é ${faixa_risco}`

})