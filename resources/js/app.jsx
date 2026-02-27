import axios from 'axios';
import { createRoot } from 'react-dom/client';
import TaskManager from './components/TaskManager';

window.axios = axios;
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
window.axios.defaults.headers.common['Accept'] = 'application/json';

const root = createRoot(document.getElementById('app'));
root.render(<TaskManager />);
