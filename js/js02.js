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
                 
    let media = parseFloat(num1 * num2) / parseFloat(2)

    divResultado.innerHTML = ` A média de pintura que será utilizada  ${media.toFixed(2).replace('.', ',')} litros`

})