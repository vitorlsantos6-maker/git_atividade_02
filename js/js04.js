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
                 
    let média = (num1+num2+num3) / (3)
   
    if 
    
 (média >= 6){
   divResultado.innerHTML = `aprovado`
 }else  {
    divResultado.innerHTML = `reprovado`
 }
    

})