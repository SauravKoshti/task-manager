<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Task Manager</title>
    <link rel="stylesheet" href="/css/tasks.css">
</head>
<body>
    <div class="container">
        <h1 class="title">Task Manager</h1>
        <div id="message" class="message hidden"></div>
        <form id="taskForm" class="form">
            <input type="hidden" id="editingId">
            <div class="form-group">
                <input type="text" id="title" placeholder="Title *">
                <p id="titleError" class="error-text hidden"></p>
            </div>
            <div class="form-group">
                <textarea id="description" placeholder="Description" rows="3"></textarea>
            </div>
            <div class="grid">
                <div>
                    <label class="form-label">Status</label>
                    <select id="status">
                        <option value="todo">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                    <p id="statusError" class="error-text hidden"></p>
                </div>
                <div>
                    <label class="form-label">Priority</label>
                    <select id="priority">
                        <option value="low">Low</option>
                        <option value="medium" selected>Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <div>
                    <label class="form-label">Due Date</label>
                    <input type="date" id="due_date" min="">
                    <p id="dueDateError" class="error-text hidden"></p>
                </div>
            </div>
            <button type="submit" class="btn btn-primary">Create Task</button>
            <button type="button" id="cancelBtn" class="btn btn-secondary hidden">Cancel</button>
        </form>
        <div class="table-container">
            <table id="taskTable">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Due Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="taskList"></tbody>
            </table>
        </div>
        <nav aria-label="Page navigation">
            <ul class="pagination" id="pagination"></ul>
        </nav>
    </div>
    <script src="/js/tasks.js"></script>
</body>
</html>
