
const btnBuscar = document.getElementById('btn-buscar');
const contenedorBuscador = document.querySelector('.buscador');

btnBuscar.addEventListener('click', () => {
  contenedorBuscador.classList.toggle('active');
});

const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');
menuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('active');
});

document.addEventListener('click', () => {
  menu.classList.remove('active');
});
