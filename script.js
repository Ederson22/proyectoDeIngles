document.addEventListener('DOMContentLoaded', () => {

    // 1. Definir los datos para ambos niveles
    const courseData = {
        'a1': [
            { title: 'Presentaciones y saludos', filename: 'A1_leccion1.pdf' },
            { title: 'Números, días y horarios', filename: 'A1_leccion2.pdf' },
            { title: 'La familia y descripciones', filename: 'A1_leccion3.pdf' },
            { title: 'La rutina diaria', filename: 'A1_leccion4.pdf' },
            { title: 'Compras y comida', filename: 'A1_leccion5.pdf' }
        ],
        'a2': [
            { title: 'Hobbies y tiempo libre', filename: 'A2_leccion1.pdf' },
            { title: 'Experiencias pasadas', filename: 'A2_leccion2.pdf' },
            { title: 'Planes futuros', filename: 'A2_leccion3.pdf' },
            { title: 'Dar y pedir direcciones', filename: 'A2_leccion4.pdf' },
            { title: 'Opiniones y comparaciones', filename: 'A2_leccion5.pdf' }
        ]
    };

    // 2. Detectar nivel desde el atributo en <body>
    const currentPageLevel = document.body.getAttribute('data-level');
    const lessonsData = courseData[currentPageLevel];

    // 3. Obtener elementos del DOM
    const lessonsContainer = document.getElementById('lessons-container');
    const progressBar = document.getElementById('progress-bar');

    // 4. Cargar el estado de progreso usando la clave única para cada nivel
    const completedLessonsKey = `completedLessons-${currentPageLevel}`;
    const completedLessons = JSON.parse(localStorage.getItem(completedLessonsKey)) || [];

    // 5. Renderizar lecciones
    function renderLessons() {
        lessonsContainer.innerHTML = '';
        lessonsData.forEach((lesson, index) => {
            const lessonItem = document.createElement('a');
            const isCompleted = completedLessons.includes(index);

            lessonItem.href = `materiales/${lesson.filename}`;
            lessonItem.classList.add('list-group-item', 'list-group-item-action', 'lesson-item');
            lessonItem.target = '_blank';

            if (isCompleted) {
                lessonItem.classList.add('lesson-completed');
            }

            lessonItem.innerHTML = `
                <div class="d-flex w-100 justify-content-between align-items-center">
                    <h5 class="mb-1">Lección ${index + 1}: ${lesson.title}</h5>
                    <span class="text-muted status-text">${isCompleted ? 'Completada' : 'No completada'}</span>
                </div>
                <small class="completed-icon">✔</small>
            `;

            lessonItem.addEventListener('click', () => {
                if (!isCompleted) {
                    completedLessons.push(index);
                    localStorage.setItem(completedLessonsKey, JSON.stringify(completedLessons));
                    renderLessons();
                    updateProgressBar();
                }
            });

            lessonsContainer.appendChild(lessonItem);
        });
    }

    // 6. Barra de progreso
    function updateProgressBar() {
        const totalLessons = lessonsData.length;
        const completedCount = completedLessons.length;
        const progressPercentage = (completedCount / totalLessons) * 100;

        progressBar.style.width = `${progressPercentage}%`;
        progressBar.setAttribute('aria-valuenow', progressPercentage);
        progressBar.textContent = `${Math.round(progressPercentage)}%`;
    }

    // 7. Ejecutar
    renderLessons();
    updateProgressBar();
});
