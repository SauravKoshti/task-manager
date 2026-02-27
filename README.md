# Task Manager

A modern task management application with dual frontend implementations:
- **React Version** - Modern SPA with React 18 + Tailwind CSS 4
- **Plain JS Version** - Vanilla JavaScript with clean separation

Built with Laravel 12 backend and RESTful API.

## Requirements

- PHP >= 8.2
- Composer
- Node.js >= 18.x
- NPM
- SQLite (default) or MySQL/PostgreSQL

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd task-manager
```

### 2. Install PHP Dependencies

```bash
composer install
```

### 3. Install JavaScript Dependencies

```bash
npm install
```

### 4. Environment Setup

Copy the example environment file:

```bash
copy .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

### 5. Database Setup

The project uses SQLite by default. The database file already exists at `database\database.sqlite`.

Run migrations:

```bash
php artisan migrate
```

For MySQL, update `.env` file:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=task_manager
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 6. Build Assets (Production Only)

For production:

```bash
npm run build
```

## Running the Application

### Option 1: Quick Start (Recommended)

Run all services with one command:

```bash
composer dev
```

This automatically starts:
- Laravel server at http://localhost:8000
- Queue worker
- Log viewer (Pail)
- Vite dev server

### Option 2: Manual Start

Open two terminals:

**Terminal 1 - Laravel Server:**
```bash
php artisan serve
```

**Terminal 2 - Vite Dev Server:**
```bash
npm run dev
```

Visit: **http://localhost:8000** (React) or **http://localhost:8000/tasks** (Plain JS)

## Testing

Run tests:

```bash
composer test
```

Or directly:

```bash
php artisan test
```

## Project Structure

```
task-manager/
├── app/
│   ├── Http/Controllers/Api/
│   │   └── TaskController.php    # API endpoints
│   └── Models/
│       └── Task.php              # Task model
├── database/
│   ├── migrations/
│   │   └── create_tasks_table.php
│   └── database.sqlite           # SQLite database
├── resources/
│   ├── css/
│   │   └── app.css              # Tailwind CSS
│   ├── js/
│   │   ├── components/
│   │   │   └── TaskManager.jsx  # Main React component
│   │   └── app.jsx              # React entry point
│   └── views/
│       └── app.blade.php        # Main layout
├── routes/
│   ├── web.php                  # Web routes
│   └── api.php                  # API routes (/api/tasks)
└── public/                      # Compiled assets
```

## Available Commands

### Composer Scripts

- `composer setup` - Complete project setup (install dependencies, generate key, migrate)
- `composer dev` - Run all development services (server, queue, logs, vite)
- `composer test` - Run PHPUnit tests

### NPM Scripts

- `npm run dev` - Start Vite dev server with HMR
- `npm run build` - Build assets for production

### Artisan Commands

- `php artisan serve` - Start Laravel server
- `php artisan migrate` - Run database migrations
- `php artisan migrate:fresh` - Reset database and re-run migrations
- `php artisan queue:listen` - Start queue worker
- `php artisan pail` - Real-time log viewer

## Features

- ✅ Create, Read, Update, Delete tasks
- ✅ Task properties: Title, Description, Status, Priority, Due Date
- ✅ Status management: To Do, In Progress, Done
- ✅ Priority levels: Low, Medium, High
- ✅ Soft deletes (tasks can be restored)
- ✅ Pagination support
- ✅ Form validation (client & server-side)
- ✅ Real-time status updates
- ✅ Responsive design with Tailwind CSS
- ✅ React 18 with Hooks
- ✅ RESTful API architecture

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | List all tasks (paginated) |
| POST | /api/tasks | Create new task |
| GET | /api/tasks/{id} | Get single task |
| PUT | /api/tasks/{id} | Update task |
| DELETE | /api/tasks/{id} | Delete task (soft delete) |

## Troubleshooting

### Port Already in Use

```bash
php artisan serve --port=8080
```

### Clear Cache

```bash
php artisan config:clear
php artisan cache:clear
php artisan view:clear
```

### Vite Not Connecting

Ensure both `php artisan serve` and `npm run dev` are running.

## License

MIT
