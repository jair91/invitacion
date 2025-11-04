document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const nextButton = document.querySelector('.next');
    const prevButton = document.querySelector('.prev');
    let currentSlide = 0;

    // Función para mostrar la diapositiva actual
    function showSlide(index) {
        // Quita la clase 'active' de todas las diapositivas
        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // Asegura que el índice esté dentro del rango
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Agrega la clase 'active' a la diapositiva actual
        slides[currentSlide].classList.add('active');
    }

    // Evento para el botón 'Siguiente'
    nextButton.addEventListener('click', function() {
        showSlide(currentSlide + 1);
    });

    // Evento para el botón 'Anterior'
    prevButton.addEventListener('click', function() {
        showSlide(currentSlide - 1);
    });

    // Muestra la primera diapositiva al cargar
    showSlide(currentSlide);

    // Opcional: Carrusel automático (descomenta para activar)
    /*
    setInterval(function() {
        showSlide(currentSlide + 1);
    }, 5000); // Cambia cada 5 segundos
    */
});