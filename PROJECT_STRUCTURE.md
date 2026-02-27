# Project Structure

## Backend Structure

### Controllers
```
app/Http/Controllers/
├── Api/
│   └── TaskController.php          # API endpoints (JSON responses)
└── TaskController.php              # Web routes (Blade views)
```

### API Controller (app/Http/Controllers/Api/TaskController.php)
- Handles API requests
- Returns JSON responses
- Used by: React frontend, Plain JS frontend, external API consumers

### Web Controller (app/Http/Controllers/TaskController.php)
- Handles web routes
- Returns Blade views
- Used by: Browser navigation

### Requests (Validation)
```
app/Http/Requests/
├── StoreTaskRequest.php            # Validation for creating tasks
└── UpdateTaskRequest.php           # Validation for updating tasks
```

### Resources (JSON Formatting)
```
app/Http/Resources/
└── TaskResource.php                # Format task data for API responses
```

### Models
```
app/Models/
└── Task.php                        # Task model with SoftDeletes
```

## Frontend Structure

### Views
```
resources/views/
├── app.blade.php                   # React app entry point
└── tasks/
    └── index.blade.php             # Plain JS version (clean, no inline JS)
```

### JavaScript
```
public/js/
└── tasks.js                        # External JS for Plain JS version
```

### CSS
```
public/css/
└── tasks.css                       # Styles for Plain JS version
```

### React Components
```
resources/js/
└── components/
    └── TaskManager.jsx             # React component with Tailwind CSS
```

## Routes

### API Routes (routes/api.php)
```php
Route::apiResource('tasks', Api\TaskController::class);
```
Generates:
- GET    /api/tasks          → index()
- POST   /api/tasks          → store()
- GET    /api/tasks/{id}     → show()
- PUT    /api/tasks/{id}     → update()
- DELETE /api/tasks/{id}     → destroy()

### Web Routes (routes/web.php)
```php
Route::get('/', function () {
    return view('app');             // React version
});

Route::get('/tasks', [TaskController::class, 'index']); // Plain JS version
```

## Benefits of This Structure

1. **Separation of Concerns**
   - API logic in `Api/` namespace
   - Web logic in root controller namespace
   - JavaScript extracted to external files

2. **Maintainability**
   - Easy to find and update code
   - Clear file organization
   - No inline JavaScript in views

3. **Scalability**
   - Can add more API controllers in `Api/` folder
   - Can add more web controllers in root folder
   - Easy to add new features

4. **Best Practices**
   - Follows Laravel conventions
   - Clean separation of frontend/backend
   - Reusable API for multiple frontends

## Access Points

- **React Version**: http://localhost:8000/ (Modern SPA with React + Tailwind)
- **Plain JS Version**: http://localhost:8000/tasks (Vanilla JavaScript)
- **API Endpoints**: http://localhost:8000/api/tasks (RESTful API)
