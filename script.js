document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-click');
    const display = document.getElementById('counter-value');
    let count = 0;

    btn.addEventListener('click', () => {
        count++;
        display.textContent = count;
        
        // Pequeña animación al hacer clic
        display.style.transform = "scale(1.2)";
        setTimeout(() => display.style.transform = "scale(1)", 100);
    });

    console.log("App cargada y lista para el despliegue cloud.");
});