document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('kinderForm');

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); 

        const submitBtn = form.querySelector('button');
        const originalText = submitBtn.innerText;
        
        submitBtn.innerText = 'Enviando al Sistema C#... 🚀';
        submitBtn.style.disabled = true;

        // Recolectamos absolutamente todos los campos requeridos por C#
        const datosInscripcion = {
            nombre: document.getElementById('webNombre').value,
            apellido: document.getElementById('webApellido').value,
            edad: document.getElementById('webEdad').value,
            genero: document.getElementById('webGenero').value,
            nacimiento: document.getElementById('webNacimiento').value,
            padre: document.getElementById('webPadre').value,
            telefono: document.getElementById('webTelefono').value,
            direccion: document.getElementById('webDireccion').value
        };

        try {
            // Enviamos todo el paquete al puerto local de tu Windows Forms
            const response = await fetch('http://localhost:5000/api/inscripcion/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datosInscripcion)
            });

            if (response.ok) {
                alert('¡Fabuloso! 🎉 Los datos completos del estudiante se enviaron al sistema de escritorio.');
                form.reset();
            } else {
                alert('El sistema C# recibió la conexión pero rechazó procesar los datos.');
            }
        } catch (error) {
            console.error(error);
            alert('Error de conexión. Asegúrate de tener el proyecto de C# ejecutándose en Visual Studio.');
        } finally {
            submitBtn.innerText = originalText;
            submitBtn.style.disabled = false;
        }
    });
});