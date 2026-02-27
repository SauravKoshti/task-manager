# Task Manager

A Laravel task management application with dual frontend implementations.

## Requirements

- PHP: 8.2+
- Laravel: 12.x
- Node.js: 18.x+
- Database: SQLite (default) / MySQL / PostgreSQL

## Setup Steps

1. Install PHP dependencies
composer install

2. Environment configuration
copy .env.example .env
php artisan key:generate

3. Database configuration

Update `.env` file:
env
DB_CONNECTION=sqlite
# OR for MySQL:
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=task_manager
# DB_USERNAME=root
# DB_PASSWORD=


4. Run migrations
php artisan migrate

5. Install JavaScript dependencies
npm install

6. Start development servers
npm run dev
php artisan serve

## Frontend Stack

### React Version (http://localhost:8000)
- React 18
- Tailwind CSS 4
- Vite
- Axios

### Plain JS Version (http://localhost:8000/tasks)
- Vanilla JavaScript
- Custom CSS
- Fetch API

## Features

- Create, Read, Update, Delete tasks
- Task status: Todo, In Progress, Done
- Priority levels: Low, Medium, High
- Due date validation
- Soft deletes
- Pagination (10 items per page)
- Success messages
- RESTful API

## API Endpoints

- `GET /api/tasks` - List all tasks (paginated)
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get single task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task (soft delete)

## License

MIT
