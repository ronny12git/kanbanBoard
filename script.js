const tasks = document.querySelectorAll('p');
console.log(tasks);
const taskContainers = document.querySelectorAll('.task-list');
console.log(taskContainers);


let draggedElement = null;

tasks.forEach(task => {
    task.addEventListener('dragstart', (e) => {
        draggedElement = e.target;
        e.dataTransfer.setData("text/plain", e.target.textContent);
    });

    task.addEventListener('dragend', (e) => {
        // Remove the transparency effect after dragging is done
        e.target.style.opacity = '1';
    });
});


taskContainers.forEach(container => {
    container.addEventListener('dragover', (e) => {
        e.preventDefault();
    });
})

taskContainers.forEach(container => {
    container.addEventListener('drop', (e) => {
        e.preventDefault();
        container.appendChild(draggedElement);
    })
}
);

