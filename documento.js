document.addEventListener('DOMContentLoaded', function() {
    // 1. Fecha actual
    const fecha = new Date().toLocaleDateString('es-AR', { 
        year: 'numeric', month: 'long', day: 'numeric' 
    });
    document.getElementById('fecha-actual').textContent = fecha;

    // 2. Generar Paleta de Colores Visual
    const contenedor = document.getElementById('contenedor-colores');
    
    // Estos son tus colores exactos de styles.css
    const colores = [
        { nombre: 'Principal', hex: '#0066CC', texto: '#fff' },
        { nombre: 'Secundario', hex: '#FFB800', texto: '#000' },
        { nombre: 'Texto', hex: '#212529', texto: '#fff' },
        { nombre: 'Gris', hex: '#6C757D', texto: '#fff' }
    ];

    colores.forEach(color => {
        const div = document.createElement('div');
        div.className = 'color-swatch';
        div.style.backgroundColor = color.hex;
        div.style.color = color.texto;
        div.innerHTML = `<span>${color.nombre}</span><span>${color.hex}</span>`;
        contenedor.appendChild(div);
    });
});