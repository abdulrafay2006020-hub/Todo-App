import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

// Enable CORS for API routes
app.use('/api/*', cors())

// API Routes
app.post('/api/auth/signup', async (c) => {
  const { fullName, email, password } = await c.req.json()
  // In localStorage implementation, just return success
  return c.json({ success: true, message: 'Signup successful' })
})

app.post('/api/auth/signin', async (c) => {
  const { email, password } = await c.req.json()
  // In localStorage implementation, just return success
  return c.json({ success: true, message: 'Signin successful' })
})

app.get('/api/tasks', async (c) => {
  // Tasks are stored in localStorage on frontend
  return c.json({ tasks: [] })
})

// Main page
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>TaskFlow - Todo App</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script>
            tailwind.config = {
                theme: {
                    extend: {
                        colors: {
                            primary: '#14b8a6',
                            'primary-dark': '#0d9488',
                            'primary-light': '#5eead4'
                        }
                    }
                }
            }
        </script>
        <style>
            body {
                font-family: system-ui, -apple-system, sans-serif;
            }
            .task-checkbox:checked ~ .task-text {
                text-decoration: line-through;
                opacity: 0.6;
            }
        </style>
    </head>
    <body class="bg-gray-50">
        <div id="app"></div>
        
        <script>
            // App State
            let currentUser = null;
            let tasks = [];
            let currentView = 'landing';

            // Initialize app
            function initApp() {
                const user = localStorage.getItem('taskflow_user');
                if (user) {
                    currentUser = JSON.parse(user);
                    loadTasks();
                    showDashboard();
                } else {
                    showLanding();
                }
            }

            // Local Storage Functions
            function loadTasks() {
                const storedTasks = localStorage.getItem(\`taskflow_tasks_\${currentUser.email}\`);
                tasks = storedTasks ? JSON.parse(storedTasks) : [];
            }

            function saveTasks() {
                localStorage.setItem(\`taskflow_tasks_\${currentUser.email}\`, JSON.stringify(tasks));
            }

            // Auth Functions
            function signup(fullName, email, password) {
                const user = { fullName, email };
                localStorage.setItem('taskflow_user', JSON.stringify(user));
                currentUser = user;
                tasks = [];
                saveTasks();
                showDashboard();
            }

            function signin(email, password) {
                const user = { email };
                localStorage.setItem('taskflow_user', JSON.stringify(user));
                currentUser = user;
                loadTasks();
                showDashboard();
            }

            function signout() {
                localStorage.removeItem('taskflow_user');
                currentUser = null;
                tasks = [];
                showLanding();
            }

            // Task Functions
            function addTask(title, description) {
                const task = {
                    id: Date.now().toString(),
                    title,
                    description,
                    completed: false,
                    createdAt: new Date().toISOString()
                };
                tasks.unshift(task);
                saveTasks();
                showDashboard();
            }

            function toggleTask(id) {
                const task = tasks.find(t => t.id === id);
                if (task) {
                    task.completed = !task.completed;
                    saveTasks();
                    showDashboard();
                }
            }

            function deleteTask(id) {
                tasks = tasks.filter(t => t.id !== id);
                saveTasks();
                showDashboard();
            }

            // View Functions
            function showLanding() {
                currentView = 'landing';
                document.getElementById('app').innerHTML = \`
                    <div class="min-h-screen flex items-center justify-center p-4">
                        <div class="w-full max-w-md text-center space-y-8">
                            <div>
                                <h1 class="text-5xl font-bold mb-4">
                                    <span class="text-gray-900">Task</span><span class="text-primary">Flow</span>
                                </h1>
                                <p class="text-gray-600 mb-3">A simple and powerful way to organize your tasks.</p>
                                <p class="text-gray-600">Stay focused and get things done — all in one place.</p>
                            </div>
                            
                            <div class="space-y-4">
                                <button onclick="showSignin()" 
                                    class="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-xl transition duration-200 shadow-lg">
                                    Sign in to Dashboard
                                </button>
                                <button onclick="showSignup()" 
                                    class="w-full bg-white hover:bg-gray-50 text-gray-900 font-semibold py-4 px-6 rounded-xl border-2 border-gray-200 transition duration-200">
                                    Create an Account
                                </button>
                            </div>
                            
                            <div class="pt-8">
                                <p class="text-gray-500 text-sm flex items-center justify-center gap-2">
                                    <span class="w-2 h-2 bg-primary rounded-full"></span>
                                    Developed by <a href="javascript:void(0)" onclick="alert('Developer: Abdul Rafay')" class="text-primary hover:underline font-medium">Abdul Rafay</a>
                                    <i class="fas fa-external-link-alt text-xs"></i>
                                </p>
                            </div>
                        </div>
                    </div>
                \`;
            }

            function showSignin() {
                currentView = 'signin';
                document.getElementById('app').innerHTML = \`
                    <div class="min-h-screen flex items-center justify-center p-4 bg-gray-50">
                        <div class="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                            <h2 class="text-3xl font-bold text-gray-900 mb-8">Sign in to your account</h2>
                            
                            <form onsubmit="handleSignin(event)" class="space-y-6">
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Email address</label>
                                    <input type="email" id="signin-email" required
                                        class="w-full px-4 py-3 border-2 border-primary rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        placeholder="Enter your email">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                                    <input type="password" id="signin-password" required
                                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        placeholder="••••••••">
                                </div>
                                
                                <button type="submit"
                                    class="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-xl transition duration-200">
                                    Sign in
                                </button>
                                
                                <p class="text-center text-gray-600">
                                    Don't have an account? <a href="javascript:void(0)" onclick="showSignup()" class="text-primary hover:underline font-semibold">Sign up</a>
                                </p>
                            </form>
                        </div>
                    </div>
                \`;
            }

            function showSignup() {
                currentView = 'signup';
                document.getElementById('app').innerHTML = \`
                    <div class="min-h-screen flex items-center justify-center p-4 bg-gray-50">
                        <div class="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                            <h2 class="text-3xl font-bold text-gray-900 mb-8">Create an account</h2>
                            
                            <form onsubmit="handleSignup(event)" class="space-y-6">
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                                    <input type="text" id="signup-name" required
                                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        placeholder="Enter your full name">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Email address</label>
                                    <input type="email" id="signup-email" required
                                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        placeholder="Enter your email">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                                    <input type="password" id="signup-password" required
                                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        placeholder="Create a password">
                                </div>
                                
                                <button type="submit"
                                    class="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-xl transition duration-200">
                                    Sign up
                                </button>
                                
                                <p class="text-center text-gray-600">
                                    Already have an account? <a href="javascript:void(0)" onclick="showSignin()" class="text-primary hover:underline font-semibold">Sign in</a>
                                </p>
                            </form>
                        </div>
                    </div>
                \`;
            }

            function showDashboard() {
                currentView = 'dashboard';
                const userName = currentUser.fullName || currentUser.email.split('@')[0];
                const userInitial = userName.charAt(0).toUpperCase();
                
                const tasksList = tasks.length === 0 
                    ? '<p class="text-center text-gray-500 py-8">No tasks yet. Add one to get started!</p>'
                    : tasks.map(task => \`
                        <div class="bg-white rounded-xl p-4 shadow-sm border-2 border-gray-100 hover:border-primary-light transition duration-200">
                            <div class="flex items-start gap-3">
                                <input type="checkbox" \${task.completed ? 'checked' : ''} 
                                    onchange="toggleTask('\${task.id}')"
                                    class="task-checkbox w-5 h-5 mt-1 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer">
                                <div class="flex-1">
                                    <h3 class="task-text font-semibold text-gray-900 \${task.completed ? 'line-through opacity-60' : ''}">\${task.title}</h3>
                                    \${task.description ? \`<p class="task-text text-gray-600 text-sm mt-1 \${task.completed ? 'line-through opacity-60' : ''}">\${task.description}</p>\` : ''}
                                </div>
                                <div class="flex gap-2">
                                    <button onclick="deleteTask('\${task.id}')" 
                                        class="text-red-500 hover:text-red-700 px-3 py-1 rounded-lg hover:bg-red-50 transition duration-200">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    \`).join('');

                document.getElementById('app').innerHTML = \`
                    <div class="min-h-screen bg-gray-50">
                        <!-- Header -->
                        <header class="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                            <div class="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                                <h1 class="text-2xl font-bold">
                                    <span class="text-gray-900">Task</span><span class="text-primary">Flow</span>
                                </h1>
                                <button onclick="showMenu()" class="text-gray-600 hover:text-gray-900">
                                    <i class="fas fa-bars text-xl"></i>
                                </button>
                            </div>
                        </header>

                        <!-- Main Content -->
                        <main class="max-w-4xl mx-auto px-4 py-8">
                            <div class="bg-gray-100 rounded-2xl p-6 mb-8">
                                <h2 class="text-3xl font-bold text-center text-gray-900 mb-4">My Todo List</h2>
                                <div class="w-12 h-1 bg-primary mx-auto rounded-full"></div>
                            </div>

                            <!-- Add Task Form -->
                            <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
                                <h3 class="text-xl font-bold text-gray-900 mb-4">Add New Task</h3>
                                <form onsubmit="handleAddTask(event)" class="space-y-4">
                                    <div>
                                        <label class="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
                                        <input type="text" id="task-title" required maxlength="200"
                                            class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Task title (1-200 characters)">
                                    </div>
                                    <div>
                                        <label class="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                                        <textarea id="task-description" maxlength="1000" rows="3"
                                            class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                                            placeholder="Optional task description (max 1000 characters)"></textarea>
                                    </div>
                                    <button type="submit"
                                        class="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-xl transition duration-200">
                                        Add Task
                                    </button>
                                </form>
                            </div>

                            <!-- Tasks List -->
                            <div class="space-y-3">
                                \${tasksList}
                            </div>
                        </main>
                    </div>

                    <!-- Menu Modal -->
                    <div id="menu-modal" class="hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-end p-4">
                        <div class="bg-white rounded-2xl shadow-2xl p-6 w-80 mt-16 mr-4">
                            <div class="flex items-center justify-between mb-6">
                                <h3 class="text-xl font-bold">
                                    <span class="text-gray-900">Task</span><span class="text-primary">Flow</span>
                                </h3>
                                <button onclick="closeMenu()" class="text-gray-500 hover:text-gray-700">
                                    <i class="fas fa-times text-xl"></i>
                                </button>
                            </div>
                            
                            <div class="space-y-4">
                                <div class="bg-primary-light bg-opacity-20 rounded-xl p-4">
                                    <p class="text-sm text-gray-600 mb-2">SIGNED IN AS</p>
                                    <p class="font-bold text-gray-900">\${userName}</p>
                                </div>
                                
                                <button onclick="signout()" 
                                    class="w-full bg-white hover:bg-red-50 text-red-500 font-semibold py-3 px-6 rounded-xl border-2 border-red-200 transition duration-200">
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </div>
                \`;
            }

            function showMenu() {
                document.getElementById('menu-modal').classList.remove('hidden');
            }

            function closeMenu() {
                document.getElementById('menu-modal').classList.add('hidden');
            }

            // Event Handlers
            function handleSignin(event) {
                event.preventDefault();
                const email = document.getElementById('signin-email').value;
                const password = document.getElementById('signin-password').value;
                signin(email, password);
            }

            function handleSignup(event) {
                event.preventDefault();
                const fullName = document.getElementById('signup-name').value;
                const email = document.getElementById('signup-email').value;
                const password = document.getElementById('signup-password').value;
                signup(fullName, email, password);
            }

            function handleAddTask(event) {
                event.preventDefault();
                const title = document.getElementById('task-title').value.trim();
                const description = document.getElementById('task-description').value.trim();
                if (title) {
                    addTask(title, description);
                }
            }

            // Initialize on load
            initApp();
        </script>
    </body>
    </html>
  `)
})

export default app
