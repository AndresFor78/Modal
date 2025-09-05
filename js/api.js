const modal = document.getElementById('miModal');
const closeBtn = modal.querySelector('.close-btn');
const btnAbrir = document.getElementById('btnAbrirModal');

function abrirModal(correctas, incorrectas) {
    document.getElementById('resCorrectas').textContent = correctas;
    document.getElementById('resIncorrectas').textContent = incorrectas;

    modal.classList.remove('hidden');
    // Forzar reflujo para que la animación corra
    void modal.offsetWidth;
    modal.classList.add('show');
}

function cerrarModal() {
    modal.classList.remove('show');
    modal.addEventListener('transitionend', () => {
        if (!modal.classList.contains('show')) {
            modal.classList.add('hidden');
        }
    }, { once: true });
}

// Eventos
btnAbrir.addEventListener('click', () => abrirModal(5, 2));
closeBtn.addEventListener('click', cerrarModal);

// Cerrar al hacer clic fuera del modal
modal.addEventListener('click', (e) => {
    if (e.target === modal) cerrarModal();
}); 