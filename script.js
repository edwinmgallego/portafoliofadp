const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// 1. Verificar si hay una preferencia guardada
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  toggleBtn.textContent = '☀️';
}

// 2. Evento de click para alternar
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');
  
  // Cambiar ícono según el modo
  if (body.classList.contains('dark')) {
    toggleBtn.textContent = '☀️';   // Modo oscuro activo, muestra sol
    localStorage.setItem('theme', 'dark');
  } else {
    toggleBtn.textContent = '🌙';   // Modo claro activo, muestra luna
    localStorage.setItem('theme', 'light');
  }
});


document.getElementById('btn-cv').addEventListener('click', () => {
  alert('Aquí iría la descarga de tu CV, por ejemplo enlazando un archivo PDF.');
});

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Gracias por tu mensaje. ¡Te responderé pronto!');
});
