# Task Manager - Setup Instructions

## Requirements
- PHP 8.1+
- Composer
- Node.js & npm
- MySQL

## Installation Steps

1. **Extract the ZIP file** to your web server directory (e.g., `c:\xampp\htdocs\`)

2. **Install PHP dependencies**
```bash
composer install
```

3. **Install Node dependencies**
```bash
npm install
```

4. **Configure environment**
```bash
copy .env.example .env
php artisan key:generate
```

5. **Update `.env` file** with your database credentials:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=task_manager
DB_USERNAME=root
DB_PASSWORD=
```

6. **Create database** in MySQL:
```sql
CREATE DATABASE task_manager;
```

7. **Run migrations**
```bash
php artisan migrate
```

8. **Build frontend assets**
```bash
npm run build
```

9. **Start the server**
```bash
php artisan serve
```

10. **Access the application**
- React version: http://localhost:8000
- Plain JS version: http://localhost:8000/tasks.blade.php

## Features
- Create, Read, Update, Delete tasks
- Task status: Todo, In Progress, Done
- Priority levels: Low, Medium, High
- Due date validation
- Soft deletes
- Pagination (10 items per page)
- Two frontend versions: React (Tailwind) and Plain JS (Custom CSS)

## API Endpoints
- GET `/api/tasks` - List all tasks (paginated)
- POST `/api/tasks` - Create new task
- GET `/api/tasks/{id}` - Get single task
- PUT `/api/tasks/{id}` - Update task
- DELETE `/api/tasks/{id}` - Delete task (soft delete)
