const avanca = document.querySelectorA11('.btnproximo');

avanca.forEach(button =>  {
    button.addEventListener('click',funtion (){
        conts atual =document.querySeletor('.ativo');
        conts proximoPasso = 'passo-'+ this.getAttribute('data-proximo');

        atual.classList.remove('ativo');
        document.getElementById(proximoPasso).classList.add('ativo');
    })
})