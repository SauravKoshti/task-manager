let currentPage = 1, lastPage = 1;

function showMessage(text) {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.classList.remove('hidden');
    setTimeout(() => msg.classList.add('hidden'), 3000);
}

// Set min date to today
document.getElementById('due_date').min = new Date().toISOString().split('T')[0];

async function fetchTasks() {
    const res = await fetch(`/api/tasks?page=${currentPage}`);
    const data = await res.json();
    lastPage = data.meta.last_page;
    
    if (data.data.length === 0) {
        document.getElementById('taskList').innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #6b7280;">No tasks found. Create your first task!</td></tr>';
        document.getElementById('pagination').innerHTML = '';
        return;
    }
    
    document.getElementById('taskList').innerHTML = data.data.map(task => `
        <tr>
            <td style="font-weight: 500; color: #111827;">${task.title}</td>
            <td style="color: #6b7280; max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${task.description || '-'}</td>
            <td>
                <select onchange="updateStatus(${task.id}, this.value)">
                    <option value="todo" ${task.status === 'todo' ? 'selected' : ''}>To Do</option>
                    <option value="in_progress" ${task.status === 'in_progress' ? 'selected' : ''}>In Progress</option>
                    <option value="done" ${task.status === 'done' ? 'selected' : ''}>Done</option>
                </select>
                <p id="err${task.id}" class="error-text hidden"></p>
            </td>
            <td>
                <span class="badge badge-${task.priority}">${task.priority}</span>
            </td>
            <td style="color: #6b7280;">${task.due_date || '-'}</td>
            <td>
                <a href="javascript:void(0)" onclick="editTask(${task.id})" class="link">Edit</a>
                <a href="javascript:void(0)" onclick="deleteTask(${task.id})" class="link link-danger">Delete</a>
            </td>
        </tr>
    `).join('');
    
    // Render pagination
    let paginationHTML = `
        <li class="page-item">
            <a class="page-link" href="#" onclick="changePage(${currentPage - 1}); return false;" aria-label="Previous" ${currentPage === 1 ? 'style="pointer-events:none;opacity:0.5;"' : ''}>
                <span aria-hidden="true">&laquo;</span>
            </a>
        </li>
    `;
    for (let i = 1; i <= lastPage; i++) {
        paginationHTML += `
            <li class="page-item ${i === currentPage ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(${i}); return false;">${i}</a>
            </li>
        `;
    }
    paginationHTML += `
        <li class="page-item">
            <a class="page-link" href="#" onclick="changePage(${currentPage + 1}); return false;" aria-label="Next" ${currentPage === lastPage ? 'style="pointer-events:none;opacity:0.5;"' : ''}>
                <span aria-hidden="true">&raquo;</span>
            </a>
        </li>
    `;
    document.getElementById('pagination').innerHTML = paginationHTML;
}

async function updateStatus(id, status) {
    const res = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ status })
    });
    if (!res.ok) {
        const data = await res.json();
        if (data.errors?.status) {
            document.getElementById(`err${id}`).textContent = data.errors.status[0];
            document.getElementById(`err${id}`).classList.remove('hidden');
        }
    }
    fetchTasks();
}

async function editTask(id) {
    const res = await fetch(`/api/tasks/${id}`);
    const task = (await res.json()).data;
    document.getElementById('editingId').value = task.id;
    document.getElementById('title').value = task.title;
    document.getElementById('description').value = task.description || '';
    document.getElementById('status').value = task.status;
    document.getElementById('priority').value = task.priority;
    document.getElementById('due_date').value = task.due_date || '';
    document.querySelector('.btn-primary').textContent = 'Update Task';
    document.getElementById('cancelBtn').classList.remove('hidden');
}

async function deleteTask(id) {
    if (confirm('Delete this task?')) {
        await fetch(`/api/tasks/${id}`, { method: 'DELETE', headers: { 'Accept': 'application/json' } });
        showMessage('Task deleted successfully!');
        fetchTasks();
    }
}

function changePage(page) {
    if (page >= 1 && page <= lastPage) {
        currentPage = page;
        fetchTasks();
    }
}

document.getElementById('taskForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    document.querySelectorAll('.error-text').forEach(el => el.classList.add('hidden'));
    
    const title = document.getElementById('title').value;
    if (!title || title.trim().length < 3) {
        document.getElementById('titleError').textContent = title ? 'The title must be at least 3 characters.' : 'The title field is required.';
        document.getElementById('titleError').classList.remove('hidden');
        return;
    }
    
    const dueDate = document.getElementById('due_date').value;
    const data = {
        title,
        description: document.getElementById('description').value,
        status: document.getElementById('status').value,
        priority: document.getElementById('priority').value
    };
    if (dueDate) data.due_date = dueDate;

    const editingId = document.getElementById('editingId').value;
    const res = await fetch(editingId ? `/api/tasks/${editingId}` : '/api/tasks', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
    });

    if (!res.ok) {
        const result = await res.json();
        if (result.errors?.due_date) {
            document.getElementById('dueDateError').textContent = result.errors.due_date[0];
            document.getElementById('dueDateError').classList.remove('hidden');
        }
        return;
    }

    const isUpdate = editingId ? true : false;
    e.target.reset();
    document.getElementById('editingId').value = '';
    document.querySelector('.btn-primary').textContent = 'Create Task';
    document.getElementById('cancelBtn').classList.add('hidden');
    showMessage(isUpdate ? 'Task updated successfully!' : 'Task created successfully!');
    fetchTasks();
});

document.getElementById('cancelBtn').addEventListener('click', () => {
    document.getElementById('taskForm').reset();
    document.getElementById('editingId').value = '';
    document.querySelector('.btn-primary').textContent = 'Create Task';
    document.getElementById('cancelBtn').classList.add('hidden');
});

fetchTasks();
