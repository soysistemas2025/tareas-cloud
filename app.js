// REEMPLAZA ESTOS DATOS CON LOS DE TU PROYECTO
const SUPABASE_URL = 'https://yjvutrfhphplhqqmehyu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlqdnV0cmZocGhwbGhxcW1laHl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0NTAyMjgsImV4cCI6MjA5NzAyNjIyOH0.ZfDBmbBBRmOA1Za5ZdVrhc3ZF5HFOUCCTOp8Kzctj_c';

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Cargar tareas al iniciar
async function cargarTareas() {
    const { data, error } = await db
        .from('tareas')
        .select('*')
        .order('created_at');

    if (error) {
        console.error("ERROR COMPLETO");
        console.log(JSON.stringify(error, null, 2));
        return;
    }

    renderTareas(data);
}

// Suscripción en tiempo real
db.channel('tareas-canal')
    .on(
        'postgres_changes',
        {
            event: '*',
            schema: 'public',
            table: 'tareas'
        },
        () => {
            cargarTareas();
        }
    )
    .subscribe();

// Agregar tarea
async function agregarTarea() {

    const titulo = document
        .getElementById('titulo')
        .value
        .trim();

    const responsable = document
        .getElementById('responsable')
        .value
        .trim();

    if (!titulo || !responsable) {
        alert('Completa todos los campos');
        return;
    }

    await db
        .from('tareas')
        .insert({
            titulo,
            responsable
        });

    document.getElementById('titulo').value = '';
    document.getElementById('responsable').value = '';
}

// Cambiar estado
async function toggleEstado(id, estado) {

    await db
        .from('tareas')
        .update({
            completada: !estado
        })
        .eq('id', id);
}

// Eliminar tarea
async function eliminarTarea(id) {

    if (confirm('¿Eliminar esta tarea?')) {

        await db
            .from('tareas')
            .delete()
            .eq('id', id);
    }
}

// Mostrar tareas
function renderTareas(tareas) {

    const contenedor =
        document.getElementById('tareas-container');

    document.getElementById('contador').textContent =
        `(${tareas.length})`;

    if (tareas.length === 0) {

        contenedor.innerHTML =
            '<p class="vacio">No hay tareas aún.</p>';

        return;
    }

    contenedor.innerHTML = tareas.map(t => `
        <div class="tarea ${t.completada ? 'completada' : ''}">
            
            <div class="tarea-info">
                <strong>${t.titulo}</strong>
                <span>Responsable: ${t.responsable}</span>
            </div>

            <div class="tarea-acciones">

                <button
                    onclick="toggleEstado('${t.id}', ${t.completada})">
                    ${t.completada ? 'Reabrir' : 'Completar'}
                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminarTarea('${t.id}')">
                    Eliminar
                </button>

            </div>

        </div>
    `).join('');
}

// Iniciar aplicación
cargarTareas();