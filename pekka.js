const imagenes = document.querySelectorAll('.carta-img');
const textos = document.querySelectorAll('.texto-item');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const numActual = document.getElementById('num-actual');

let indiceActual = 0; //empezamos con la primera foto

const totalItems = imagenes.length; //saber la longitud de las imagenes

function actualizarGaleria() {

    imagenes.forEach(img => img.classList.remove('activa'));
    textos.forEach(texto => texto.classList.remove('activa'));

    imagenes[indiceActual].classList.add('activa');
    textos[indiceActual].classList.add('activa');

    numActual.textContent = indiceActual +1;

}

//boton siguiente
btnNext.addEventListener('click', () =>{
    indiceActual++;
    if(indiceActual >= totalItems) {
        indiceActual = 0; //si llegamos al final, regresamos al principio
    }
    actualizarGaleria();
});

//boton anterior
btnPrev.addEventListener('click', () =>{
    indiceActual--;
    if(indiceActual < 0) {
        indiceActual = totalItems -1; 
    }
    actualizarGaleria();
});