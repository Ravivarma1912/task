// Drag and Drop functionality for Kanban Board
function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
    ev.target.style.opacity = '0.5';
}

function drop(ev) {
    ev.preventDefault();
    var data = ev.dataTransfer.getData("text");
    var target = ev.target;
    
    // Find the closest kanban-column if dropped on a child element
    while (target && !target.classList.contains('kanban-column')) {
        target = target.parentElement;
    }
    
    if (target && target.classList.contains('kanban-column')) {
        const element = document.getElementById(data);
        element.style.opacity = '1';
        target.appendChild(element);
        
        // Update counts
        updateCounts();
        
        // Add specific styles if moved to Done
        if (target.id === 'done') {
            element.classList.add('completed');
            const meta = element.querySelector('.task-meta');
            meta.innerHTML = '<i class="fa-solid fa-check"></i> Done';
        } else {
            element.classList.remove('completed');
            // Reset to original icon if moved back
            const meta = element.querySelector('.task-meta');
            if(meta.innerHTML.includes('Done')) {
                meta.innerHTML = '<i class="fa-regular fa-clock"></i> Updated';
            }
        }
    }
}

// Ensure elements reset opacity when drag ends
document.addEventListener('dragend', function(ev) {
    if (ev.target.classList && ev.target.classList.contains('task-card')) {
        ev.target.style.opacity = '1';
    }
});

function updateCounts() {
    const columns = document.querySelectorAll('.kanban-column');
    columns.forEach(column => {
        const count = column.querySelectorAll('.task-card').length;
        const countBadge = column.querySelector('.count');
        if (countBadge) {
            countBadge.innerText = count;
        }
    });
}
