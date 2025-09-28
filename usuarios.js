document.getElementById('btnUsuarios').addEventListener('click', async function() {
    const lista = document.getElementById('listaUsuarios');
    lista.innerHTML = 'Cargando...';
    lista.classList.add('visible');
    try {
        const response = await fetch('https://randomuser.me/api/?results=5&nat=es');
        const data = await response.json();

        // Crear tabla con bordes y fondo blanco
        let tabla = `
            <table style="width:100%;border-collapse:collapse;background:#fff;">
                <thead>
                    <tr>
                        <th style="border:1px solid #ccc;padding:8px;">Foto</th>
                        <th style="border:1px solid #ccc;padding:8px;">Nombre</th>
                        <th style="border:1px solid #ccc;padding:8px;">Email</th>
                        <th style="border:1px solid #ccc;padding:8px;">Ciudad</th>
                        <th style="border:1px solid #ccc;padding:8px;">País</th>
                    </tr>
                </thead>
                <tbody>
        `;

        data.results.forEach(usuario => {
            tabla += `
                <tr>
                    <td style="text-align:center;border:1px solid #ccc;padding:8px;">
                        <img src="${usuario.picture.thumbnail}" alt="Foto de ${usuario.name.first}" style="border-radius:50%;">
                    </td>
                    <td style="border:1px solid #ccc;padding:8px;">${usuario.name.first} ${usuario.name.last}</td>
                    <td style="border:1px solid #ccc;padding:8px;">${usuario.email}</td>
                    <td style="border:1px solid #ccc;padding:8px;">${usuario.location.city}</td>
                    <td style="border:1px solid #ccc;padding:8px;">${usuario.location.country}</td>
                </tr>
            `;
        });

        tabla += `
                </tbody>
            </table>
        `;

        lista.innerHTML = tabla;
    } catch (error) {
        lista.innerHTML = 'Error al cargar usuarios.';
    }
});