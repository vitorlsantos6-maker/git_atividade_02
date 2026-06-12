//PEGANDO ELEMENTOS
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//CAPTURANDO O EVENTO SE SUBMIT
formDados.addEventListener('submit', (evt) =>
{

    evt.preventDefault()

    const form_num = new FormData(formDados)

    let num1 = parseFloat(form_num.get('num1'))
    let num2 = parseFloat(form_num.get('num2'))
    let num3 = parseFloat(form_num.get('num3'))
                 
    let gasolina = (num1 / num2) 
    let valor = (gasolina * num3)
    divResultado.innerHTML = `${gasolina} litros, vai gastar ${valor} reais`

})