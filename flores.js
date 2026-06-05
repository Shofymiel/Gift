function crearLluviaDeFlores() {
    const contenedor = document.getElementById('lluvia-flores');
    
    // Puedes agregar o quitar emojis de esta lista
    const tiposDeFlores = ['🌸', '🌺', '💮', '🌼', '🌷']; 
    
    const cantidadFlores = 75; // Cuántas flores caen al mismo tiempo

    for (let i = 0; i < cantidadFlores; i++) {
        let flor = document.createElement('div');
        flor.classList.add('flor');

        // 1. Elige una flor al azar de la lista
        flor.innerText = tiposDeFlores[Math.floor(Math.random() * tiposDeFlores.length)];

        // 2. La coloca en una posición horizontal aleatoria
        flor.style.left = Math.random() * 100 + 'vw';

        // 3. Le da una velocidad de caída aleatoria (entre 4 y 9 segundos)
        let duracion = Math.random() * 5 + 4;
        flor.style.animationDuration = duracion + 's';

        // 4. Hace que algunas tarden más en empezar a caer que otras
        flor.style.animationDelay = Math.random() * 5 + 's';

        // Pega la flor en la pantalla
        contenedor.appendChild(flor);
    }
}

// Cuando la página termina de cargar, arranca la lluvia automáticamente
window.onload = crearLluviaDeFlores;