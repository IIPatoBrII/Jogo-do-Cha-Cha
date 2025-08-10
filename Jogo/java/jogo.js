const gato =document.querySelector('.gato');
const caixa =document.querySelector('.caixa');
const cidade = document.querySelector('.cidade')


const pulo = ()=>{
gato.classList.add('pulo');

setTimeout(() =>{
gato.classList.remove('pulo')
},500);
 }

const loop = setInterval(()=>{

 const caixaPosition = caixa.offsetLeft;
const gatoPosition = +window.getComputedStyle(gato).bottom.replace('px','')

if(caixaPosition <= 115 && caixaPosition > 0 && gatoPosition < 140) {

 caixa.style.animation = 'none';
 caixa.style.left = `${caixaPosition}px`;

 gato.style.animation = 'none';
 gato.style.bottom = `${gatoPosition}px`;

 cidade.style.animationPlayState = 'paused';

gato.src = "./imagens/vcmorreu.png";
gato.style.width = '70px'

clearInterval(loop);
 }
 

},10);

document.addEventListener('keydown', pulo);

