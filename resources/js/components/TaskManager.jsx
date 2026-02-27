import { useState, useEffect } from 'react';
import axios from 'axios';

export default function TaskManager() {
    const [tasks, setTasks] = useState([]);
    const [form, setForm] = useState({ title: '', description: '', status: 'todo', priority: 'medium', due_date: '' });
    const [editing, setEditing] = useState(null);
    const [errors, setErrors] = useState({});
    const [statusErrors, setStatusErrors] = useState({});
    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchTasks();
    }, [page]);

    const fetchTasks = async () => {
        try {
            const { data } = await axios.get(`/api/tasks?page=${page}`);
            setTasks(data.data);
            setLastPage(data.meta.last_page);
        } catch (err) {
            console.error('Fetch error:', err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        
        // Client-side validation
        const newErrors = {};
        if (!form.title || form.title.trim() === '') {
            newErrors.title = ['The title field is required.'];
        } else if (form.title.trim().length < 3) {
            newErrors.title = ['The title must be at least 3 characters.'];
        }
        
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        
        try {
            const payload = {
                title: form.title,
                description: form.description,
                status: form.status,
                priority: form.priority,
                ...(form.due_date && { due_date: form.due_date })
            };
            
            console.log('Sending payload:', payload);
            
            if (editing) {
                const res = await axios.put(`/api/tasks/${editing}`, payload);
                console.log('Update success:', res.data);
                setEditing(null);
                setMessage('Task updated successfully!');
            } else {
                const res = await axios.post('/api/tasks', payload);
                console.log('Create success:', res.data);
                setMessage('Task created successfully!');
            }
            setForm({ title: '', description: '', status: 'todo', priority: 'medium', due_date: '' });
            await fetchTasks();
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            console.error('Submit error:', err);
            console.error('Error response:', err.response);
            if (err.response?.data?.errors) {
                setErrors(err.response.data.errors);
            }
        }
    };

    const handleEdit = (task) => {
        setForm({ title: task.title, description: task.description || '', status: task.status, priority: task.priority, due_date: task.due_date || '' });
        setEditing(task.id);
    };

    const handleStatusChange = async (id, newStatus) => {
        setStatusErrors({});
        try {
            await axios.put(`/api/tasks/${id}`, { status: newStatus });
            await fetchTasks();
        } catch (err) {
            if (err.response?.data?.errors?.status) {
                setStatusErrors({ [id]: err.response.data.errors.status[0] });
            } else if (err.response?.data?.message) {
                setStatusErrors({ [id]: err.response.data.message });
            }
        }
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this task?')) {
            await axios.delete(`/api/tasks/${id}`);
            setMessage('Task deleted successfully!');
            fetchTasks();
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Task Manager</h1>

            {message && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
                <div className="mb-4">
                    <input 
                        type="text" 
                        placeholder="Title *" 
                        value={form.title} 
                        onChange={e => setForm({...form, title: e.target.value})} 
                        className={`w-full border p-2 rounded ${errors.title ? 'border-red-500' : ''}`}
                    />
                    {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title[0]}</p>}
                </div>
                <div className="mb-4">
                    <textarea 
                        placeholder="Description" 
                        value={form.description} 
                        onChange={e => setForm({...form, description: e.target.value})} 
                        className="w-full border p-2 rounded"
                        rows="3"
                    />
                </div>
                <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Status</label>
                        <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="w-full border p-2 rounded">
                            <option value="todo">To Do</option>
                            <option value="in_progress">In Progress</option>
                            <option value="done">Done</option>
                        </select>
                        {errors.status && <p className="text-red-500 text-sm mt-1">{errors.status[0]}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Priority</label>
                        <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})} className="w-full border p-2 rounded">
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Due Date</label>
                        <input 
                            type="date" 
                            value={form.due_date} 
                            onChange={e => setForm({...form, due_date: e.target.value})} 
                            className={`w-full border p-2 rounded ${errors.due_date ? 'border-red-500' : ''}`}
                            min={new Date().toISOString().split('T')[0]}
                        />
                        {errors.due_date && <p className="text-red-500 text-sm mt-1">{errors.due_date[0]}</p>}
                    </div>
                </div>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    {editing ? 'Update' : 'Create'} Task
                </button>
                {editing && <button type="button" onClick={() => { setEditing(null); setForm({ title: '', description: '', status: 'todo', priority: 'medium', due_date: '' }); setErrors({}); }} className="ml-2 bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>}
            </form>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {tasks.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                    No tasks found. Create your first task!
                                </td>
                            </tr>
                        ) : (
                            tasks.map(task => (
                                <tr key={task.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{task.title}</td>
                                <td className="px-6 py-4 text-gray-600 max-w-xs truncate">{task.description || '-'}</td>
                                <td className="px-6 py-4">
                                    <select 
                                        value={task.status} 
                                        onChange={(e) => handleStatusChange(task.id, e.target.value)} 
                                        className="border px-2 py-1 rounded text-sm"
                                    >
                                        <option value="todo">To Do</option>
                                        <option value="in_progress">In Progress</option>
                                        <option value="done">Done</option>
                                    </select>
                                    {statusErrors[task.id] && <p className="text-red-500 text-xs mt-1">{statusErrors[task.id]}</p>}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${task.priority === 'high' ? 'bg-red-100 text-red-800' : task.priority === 'medium' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                                        {task.priority}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-600">{task.due_date || '-'}</td>
                                <td className="px-6 py-4">
                                    <button onClick={() => handleEdit(task)} className="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                                    <button onClick={() => handleDelete(task.id)} className="text-red-600 hover:text-red-800">Delete</button>
                                </td>
                            </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {tasks.length > 0 && (
                <nav aria-label="Page navigation" className="mt-6">
                <ul className="flex justify-center items-center gap-1">
                    <li>
                        <button 
                            onClick={() => setPage(p => Math.max(1, p - 1))} 
                            disabled={page === 1}
                            className="px-3 py-2 border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Previous"
                        >
                            <span aria-hidden="true">&laquo;</span>
                        </button>
                    </li>
                    {[...Array(lastPage)].map((_, i) => (
                        <li key={i + 1}>
                            <button 
                                onClick={() => setPage(i + 1)}
                                className={`px-3 py-2 border rounded hover:bg-gray-100 ${page === i + 1 ? 'bg-blue-500 text-white hover:bg-blue-600' : ''}`}
                            >
                                {i + 1}
                            </button>
                        </li>
                    ))}
                    <li>
                        <button 
                            onClick={() => setPage(p => Math.min(lastPage, p + 1))} 
                            disabled={page === lastPage}
                            className="px-3 py-2 border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Next"
                        >
                            <span aria-hidden="true">&raquo;</span>
                        </button>
                    </li>
                </ul>
            </nav>
            )}
        </div>
    );
}
