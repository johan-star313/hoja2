document.querySelectorAll('.project-item').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        // Calculamos la posición exacta del mouse dentro del div
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Pasamos los valores al CSS
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});