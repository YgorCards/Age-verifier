function verificar(){
    let data = new Date()
    let ano = data.getFullYear()
    let fAno = document.getElementById('txtano')
    let resul = document.getElementById('res')

    if(fAno.value.length == 0 || fAno.value > ano){
        alert('Verifique os dados corretamente')
    }else{
        let fSex = document.getElementsByName('radsex')
        let idade = ano - Number(fAno.value)
        let genero = ''
        if (fSex[0].checked){
            genero = 'Homem'
        }else if (fSex[1]. checked) {
            genero = 'Mulher'
        }
        resul.style.color = 'white'
        resul.style.textAlign = 'center'
        resul.innerHTML = `Detectado ${genero} com ${idade} anos.`
        
    }

}