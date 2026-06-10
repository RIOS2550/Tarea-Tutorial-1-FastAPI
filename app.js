const API_URL = '/api/tareas';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const contador = document.getElementById('contador');
async function cargarTareas() {
    list.innerHTML = '';

    const res = await fetch(API_URL);
    const tareas = await res.json();
const completadas = tareas.filter(t => t.completada).length;
const pendientes = tareas.length - completadas;
contador.textContent =
`Total: ${tareas.length} | Completadas: ${completadas} | Pendientes: ${pendientes}`;

    tareas.forEach(tarea => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = tarea.titulo;

        if (tarea.completada) {
            span.classList.add('completada');
        }

        span.addEventListener('click', async () => {
            await fetch(`${API_URL}/${tarea.id}/completar`, {
                method: 'PUT'
            });

            cargarTareas();
        });

        const btn = document.createElement('button');
        btn.textContent = 'Eliminar';

        btn.onclick = async (e) => {
    e.stopPropagation();

    const confirmar = confirm(
        "¿Seguro que deseas eliminar esta tarea?"
    );

    if (!confirmar) return;

    await fetch(`${API_URL}/${tarea.id}`, {
        method: 'DELETE'
    });

    cargarTareas();
};

        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);
    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const titulo = input.value.trim();

    if (!titulo) return;

    await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            titulo: titulo
        })
    });

    input.value = '';

    cargarTareas();
});

cargarTareas();