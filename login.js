document.getElementById('formularioLogin').addEventListener('submit', function(event) {
    event.preventDefault(); // evita que el formulario se envie automaticamente

    // Obtener valores
    const usuario = document.getElementById('usuario').value;
    const contrasena = document.getElementById('contrasena').value;

    // Validación basica
    if (usuario === 'katerin' && contrasena === "12345") {
        alert('Inicio de sesión exitoso. ¡Bienvenido!');
        
        // Redirección
        window.location.href = "login1.html"
    } else {
        alert('Usuario o contraseña incorrectos. Intenta nuevamente.');
    }
});