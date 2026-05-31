document.addEventListener('DOMContentLoaded', function () {

    const todos = [];
    const RENDER_EVENT = 'render-todo';

    const submitForm = document.getElementById('form');

    submitForm.addEventListener('submit', function (event) {
        event.preventDefault();
        addTodo();
    });

    function addTodo() {

        const name = document.getElementById('name').value;
        const textTodo = document.getElementById('title').value;
        const timestamp = document.getElementById('date').value;

        const todoObject = {
            id: +new Date(),
            name: name,
            task: textTodo,
            timestamp: timestamp,
            isCompleted: false
        };

        todos.push(todoObject);

        document.getElementById('name').value = '';
        document.getElementById('title').value = '';
        document.getElementById('date').value = '';

        document.dispatchEvent(new Event(RENDER_EVENT));
    }

    function makeTodo(todoObject) {

        const textTitle = document.createElement('h2');
        textTitle.innerText = todoObject.task;

        const textName = document.createElement('p');
        textName.innerText = todoObject.name;

        const textTimestamp = document.createElement('p');
        textTimestamp.innerText = todoObject.timestamp;

        const textContainer = document.createElement('div');
        textContainer.classList.add('inner');

        textContainer.append(textTitle, textName, textTimestamp);

        const container = document.createElement('div');
        container.classList.add('item', 'shadow');

        container.append(textContainer);

        // todo selesai
        if (todoObject.isCompleted) {

            const undoButton = document.createElement('button');
            undoButton.innerText = '↺';

            undoButton.addEventListener('click', function () {
                todoObject.isCompleted = false;
                document.dispatchEvent(new Event(RENDER_EVENT));
            });

            const deleteButton = document.createElement('button');
            deleteButton.innerText = '🗑';

            deleteButton.addEventListener('click', function () {

                const todoIndex = todos.findIndex(function (todo) {
                    return todo.id === todoObject.id;
                });

                todos.splice(todoIndex, 1);

                document.dispatchEvent(new Event(RENDER_EVENT));
            });

            container.append(undoButton, deleteButton);

        } else {

            const checkButton = document.createElement('button');
            checkButton.innerText = '✓';

            checkButton.addEventListener('click', function () {
                todoObject.isCompleted = true;
                document.dispatchEvent(new Event(RENDER_EVENT));
            });

            const deleteButton = document.createElement('button');
            deleteButton.innerText = '🗑';

            deleteButton.addEventListener('click', function () {

                const todoIndex = todos.findIndex(function (todo) {
                    return todo.id === todoObject.id;
                });

                todos.splice(todoIndex, 1);

                document.dispatchEvent(new Event(RENDER_EVENT));
            });

            container.append(checkButton, deleteButton);
        }

        return container;
    }

    document.addEventListener(RENDER_EVENT, function () {

        const todosList = document.getElementById('todos');
        todosList.innerHTML = '';

        const completedList = document.getElementById('completed-todos');
        completedList.innerHTML = '';

        for (const todo of todos) {

            const todoElement = makeTodo(todo);

            if (todo.isCompleted) {
                completedList.append(todoElement);
            } else {
                todosList.append(todoElement);
            }
        }
    });

});