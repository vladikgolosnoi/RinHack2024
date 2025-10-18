document.addEventListener('DOMContentLoaded', function() {
    // Пример данных
    const students = [
        { name: "Алексей", grades: [
            { subject: "Русский язык", grade: "2", absence: "" },
            { subject: "Литература", grade: "Н", absence: "" },
            { subject: "Музыка", grade: "2", absence: "" },
            { subject: "Обществознание", grade: "", absence: "" },
            { subject: "История", grade: "4", absence: "" },
            { subject: "Алгебра", grade: "Н", absence: "" },
            { subject: "Геометрия", grade: "3", absence: "" },
            { subject: "Информатика", grade: "2", absence: "" },
            { subject: "Физика", grade: "3", absence: "" },
            { subject: "Химия", grade: "Н", absence: "" },
            { subject: "Биология", grade: "Н", absence: "" },
            { subject: "География", grade: "Н", absence: "" },
            { subject: "Физическая культура", grade: "5", absence: "" },
            { subject: "Труд/Технология", grade: "Н", absence: "" },
            { subject: "ОБЖ", grade: "2", absence: "" },
            { subject: "Английский язык", grade: "Н", absence: "" },
            { subject: "Немецкий язык", grade: "Н", absence: "" }
        ]}
    ];

    // Функция для отображения данных в таблице
    function renderTable(data) {
        const tableBody = document.querySelector('#journalTable tbody');
        tableBody.innerHTML = '';

        data.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.subject}</td>
                <td><input type="text" value="${item.grade}" ${item.editable ? '' : 'disabled'}></td>
                <td><input type="text" value="${item.absence}" ${item.editable ? '' : 'disabled'}></td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Обработка события авторизации
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Простой пример авторизации
        if (username === 'teacher' && password === '12345') {
            window.location.href = 'teacher.html';
        } else if (username === 'parent' && password === '12345') {
            window.location.href = 'parent.html';
        } else if (username === 'student' && password === '12345') {
            window.location.href = 'student.html';
        } else {
            alert('Неверный логин или пароль');
        }
    });

    // Обработка события выхода
    document.getElementById('logoutBtn').addEventListener('click', function() {
        window.location.href = 'index.html';
    });

    // Обработка события выбора класса и предмета (для преподавателя)
    document.getElementById('classSelect').addEventListener('change', function() {
        // Здесь можно добавить логику для загрузки данных по выбранному классу
        renderTable(students[0].grades.map(grade => ({ ...grade, editable: true })));
    });

    document.getElementById('subjectSelect').addEventListener('change', function() {
        // Здесь можно добавить логику для загрузки данных по выбранному предмету
        renderTable(students[0].grades.map(grade => ({ ...grade, editable: true })));
    });

    // Обработка события выбора ученика (для родителя)
    document.getElementById('studentSelect').addEventListener('change', function() {
        // Здесь можно добавить логику для загрузки данных по выбранному ученику
        renderTable(students[0].grades);
    });

    // Обработка события выбора даты
    document.getElementById('dateSelect').addEventListener('change', function() {
        // Здесь можно добавить логику для загрузки данных по выбранной дате
    });

    // Обработка события сохранения изменений (для преподавателя)
    document.getElementById('saveBtn').addEventListener('click', function() {
        const rows = document.querySelectorAll('#journalTable tbody tr');
        rows.forEach(row => {
            const inputs = row.querySelectorAll('input');
            const grade = students[0].grades.find(g => g.subject === row.children[0].textContent);
            if (grade) {
                grade.grade = inputs[0].value;
                grade.absence = inputs[1].value;
            }
        });
        alert('Изменения сохранены');
    });

    // Инициализация таблицы при загрузке страницы
    if (window.location.pathname.includes('teacher.html')) {
        renderTable(students[0].grades.map(grade => ({ ...grade, editable: true })));
    } else if (window.location.pathname.includes('parent.html') || window.location.pathname.includes('student.html')) {
        renderTable(students[0].grades);
    }
});