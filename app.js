// Initial mock data simulating a database
let tasks = [
    {
        id: 'TSK-101',
        room: '204',
        reporter: 'Maria G.',
        type: 'Plumbing',
        description: 'Leaking faucet in the bathroom. Causes noise during the night.',
        status: 'pending',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        photos: []
    },
    {
        id: 'TSK-102',
        room: '312',
        reporter: 'John D.',
        type: 'Electrical',
        description: 'Bedside lamp is not turning on. Bulb replacement needed.',
        status: 'in-progress',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        photos: []
    },
    {
        id: 'TSK-103',
        room: '105',
        reporter: 'Carlos R.',
        type: 'HVAC',
        description: 'AC is blowing warm air.',
        status: 'completed',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        photos: []
    }
];

// Mock data for Housekeeping
let housekeepingRooms = [
    { room: '101', status: 'clean', housekeepingStatus: 'inspected' },
    { room: '102', status: 'dirty', housekeepingStatus: 'cleaning' },
    { room: '105', status: 'dirty', housekeepingStatus: 'pending' },
    { room: '204', status: 'clean', housekeepingStatus: 'inspected' },
    { room: '312', status: 'clean', housekeepingStatus: 'ready' }
];

// Mock data for Preventive Maintenance
let pmTasks = [
    { id: 'PM-001', title: 'Boiler Monthly Inspection', frequency: 'Monthly', nextDue: new Date(Date.now() + 86400000 * 5).toLocaleDateString(), assignee: 'Engineering' },
    { id: 'PM-002', title: 'AC Filter Replacement (Floor 1)', frequency: 'Quarterly', nextDue: new Date(Date.now() + 86400000 * 12).toLocaleDateString(), assignee: 'HVAC Team' },
    { id: 'PM-003', title: 'Fire Extinguisher Check', frequency: 'Annual', nextDue: new Date(Date.now() + 86400000 * 2).toLocaleDateString(), assignee: 'Safety Officer' }
];

// i18n Dictionary
const translations = {
    en: {
        'nav.dashboard': 'Dashboard',
        'nav.report': 'Report Issues',
        'nav.preventive': 'Preventive Maint.',
        'nav.housekeeping': 'Housekeeping',
        'nav.reports': 'Generate Reports',
        'title.dashboard': 'Maintenance Dashboard',
        'subtitle.dashboard': 'Overview of current tasks and room incidents',
        'title.report': 'Report New Issue',
        'subtitle.report': 'Submit a maintenance request for an incident or repair',
        'title.preventive': 'Preventive Maintenance',
        'subtitle.preventive': 'Scheduled inspections and routine checks',
        'title.housekeeping': 'Housekeeping Status',
        'subtitle.housekeeping': 'Real-time overview of room cleaning states',
        'title.reports': 'Generated Reports',
        'subtitle.reports': 'View and print task reports by status',
        'role.admin': 'Admin',
        'role.staff': 'Staff/Reporter',
        'lbl.pending': 'Pending',
        'lbl.in-progress': 'In Progress',
        'lbl.completed': 'Completed',
        'lbl.recent-reports': 'Recent Reports',
        'btn.new-report': 'New Report',
        'empty.all-caught-up': 'All caught up!',
        'empty.no-pending': 'There are no pending maintenance issues.',
        'lbl.room': 'Room',
        'lbl.issue': 'Issue',
        'form.room-num': 'Room Number *',
        'form.reported-by': 'Reported By *',
        'form.category': 'Issue Category *',
        'form.desc': 'Description & Notes *',
        'form.photo': 'Photo Evidence (Optional)',
        'form.upload-txt': 'Click to upload or drag photos here',
        'btn.cancel': 'Cancel',
        'btn.submit': 'Submit Report',
        'lbl.sched-tasks': 'Scheduled Tasks',
        'th.task-name': 'Task Name',
        'th.freq': 'Frequency',
        'th.assigned': 'Assigned To',
        'th.next-due': 'Next Due',
        'th.action': 'Action',
        'btn.mark-done': 'Mark Done',
        'lbl.filter-status': 'Filter Status:',
        'lbl.all-tasks': 'All Tasks',
        'btn.print': 'Print / Export',
        'th.date-reported': 'Date Reported',
        'th.status': 'Status',
        'modal.task-details': 'Task Details',
        'btn.close': 'Close',
        'btn.save': 'Save Changes',
        'modal.desc': 'Description / Notes',
        'modal.photos': 'Attached Photos',
        'msg.success': 'Report submitted successfully!',
        'cat.plumbing': 'Plumbing',
        'cat.electrical': 'Electrical',
        'cat.hvac': 'HVAC / AC',
        'cat.furniture': 'Furniture',
        'cat.cleaning': 'Cleaning / Housekeeping',
        'cat.other': 'Other'
    },
    es: {
        'nav.dashboard': 'Panel Principal',
        'nav.report': 'Reportar Problema',
        'nav.preventive': 'Mantenimiento Prev.',
        'nav.housekeeping': 'Limpieza',
        'nav.reports': 'Generar Reportes',
        'title.dashboard': 'Panel de Mantenimiento',
        'subtitle.dashboard': 'Resumen de tareas actuales e incidencias',
        'title.report': 'Reportar Nuevo Problema',
        'subtitle.report': 'Envía una solicitud de reparación',
        'title.preventive': 'Mantenimiento Preventivo',
        'subtitle.preventive': 'Inspecciones programadas y revisiones de rutina',
        'title.housekeeping': 'Estado de Limpieza',
        'subtitle.housekeeping': 'Vista en tiempo real del estado de las habitaciones',
        'title.reports': 'Reportes Generados',
        'subtitle.reports': 'Ver e imprimir reportes de tareas por estado',
        'role.admin': 'Administrador',
        'role.staff': 'Personal',
        'lbl.pending': 'Pendiente',
        'lbl.in-progress': 'En Progreso',
        'lbl.completed': 'Completado',
        'lbl.recent-reports': 'Reportes Recientes',
        'btn.new-report': 'Nuevo Reporte',
        'empty.all-caught-up': '¡Todo al día!',
        'empty.no-pending': 'No hay problemas de mantenimiento pendientes.',
        'lbl.room': 'Habit',
        'lbl.issue': 'Problema',
        'form.room-num': 'Número de Habitación *',
        'form.reported-by': 'Reportado Por *',
        'form.category': 'Categoría del Problema *',
        'form.desc': 'Descripción y Notas *',
        'form.photo': 'Evidencia Fotográfica (Opcional)',
        'form.upload-txt': 'Haz clic para subir o arrastra fotos aquí',
        'btn.cancel': 'Cancelar',
        'btn.submit': 'Enviar Reporte',
        'lbl.sched-tasks': 'Tareas Programadas',
        'th.task-name': 'Nombre de Tarea',
        'th.freq': 'Frecuencia',
        'th.assigned': 'Asignado a',
        'th.next-due': 'Próximo Vencimiento',
        'th.action': 'Acción',
        'btn.mark-done': 'Marcar Hecho',
        'lbl.filter-status': 'Filtrar Estado:',
        'lbl.all-tasks': 'Todas las Tareas',
        'btn.print': 'Imprimir / Exportar',
        'th.date-reported': 'Fecha Reporte',
        'th.status': 'Estado',
        'modal.task-details': 'Detalles de la Tarea',
        'btn.close': 'Cerrar',
        'btn.save': 'Guardar Cambios',
        'modal.desc': 'Descripción / Notas',
        'modal.photos': 'Fotos Adjuntas',
        'msg.success': '¡Reporte enviado exitosamente!',
        // Added missing translations
        'lbl.reporter': 'Reportado por',
        'lbl.date-time': 'Fecha/Hora',
        'cat.plumbing': 'Plomería',
        'cat.electrical': 'Electricidad',
        'cat.hvac': 'Climatización (AC)',
        'cat.furniture': 'Mobiliario',
        'cat.cleaning': 'Limpieza',
        'cat.other': 'Otro'
    }
};

let currentLang = 'en';

function getTranslatedCategory(type) {
    if (!type) return '';
    const key = 'cat.' + type.toLowerCase();
    return translations[currentLang][key] || type;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[currentLang][key];
            } else {
                el.textContent = translations[currentLang][key];
            }
        }
    });

    // Re-apply titles based on current page if active
    const activeLink = document.querySelector('.nav-links li.active');
    if(activeLink) {
        const pageId = activeLink.getAttribute('data-page');
        const pageConfig = pages[pageId];
        pageTitle.textContent = translations[currentLang][pageConfig.titleKey] || pageConfig.title;
        pageSubtitle.textContent = translations[currentLang][pageConfig.subtitleKey] || pageConfig.subtitle;
    }
}

// Load tasks from local storage or set initial
if (localStorage.getItem('hotelTasks')) {
    tasks = JSON.parse(localStorage.getItem('hotelTasks'));
} else {
    saveTasks();
}

function saveTasks() {
    localStorage.setItem('hotelTasks', JSON.stringify(tasks));
}

// Router/Page configuration
const pages = {
    dashboard: {
        title: 'Maintenance Dashboard', titleKey: 'title.dashboard',
        subtitle: 'Overview of current tasks and room incidents', subtitleKey: 'subtitle.dashboard',
        render: renderDashboard
    },
    'new-report': {
        title: 'Report New Issue', titleKey: 'title.report',
        subtitle: 'Submit a maintenance request for an incident or repair', subtitleKey: 'subtitle.report',
        render: renderNewReportForm
    },
    preventive: {
        title: 'Preventive Maintenance', titleKey: 'title.preventive',
        subtitle: 'Scheduled inspections and routine checks', subtitleKey: 'subtitle.preventive',
        render: renderPreventive
    },
    housekeeping: {
        title: 'Housekeeping Status', titleKey: 'title.housekeeping',
        subtitle: 'Real-time overview of room cleaning states', subtitleKey: 'subtitle.housekeeping',
        render: renderHousekeeping
    },
    reports: {
        title: 'Generated Reports', titleKey: 'title.reports',
        subtitle: 'View and print task reports by status', subtitleKey: 'subtitle.reports',
        render: renderReports
    }
};

// DOM Elements
const contentArea = document.getElementById('content-area');
const navLinks = document.querySelectorAll('.nav-links li');
const pageTitle = document.getElementById('page-title');
const pageSubtitle = document.getElementById('page-subtitle');
const roleSelector = document.getElementById('role-selector');
const roleIcon = document.getElementById('role-icon');

// Global State
let currentUserRole = roleSelector ? roleSelector.value : 'admin';

// Initialize app
function init() {
    // Add navigation listeners
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const pageId = e.currentTarget.getAttribute('data-page');
            navigateTo(pageId);
        });
    });

    // Handle Language changes
    document.getElementById('btn-en').addEventListener('click', () => setLanguage('en'));
    document.getElementById('btn-es').addEventListener('click', () => setLanguage('es'));

    // Handle role changes
    if (roleSelector) {
        roleSelector.addEventListener('change', (e) => {
            currentUserRole = e.target.value;
            // Update icon visually
            roleIcon.className = currentUserRole === 'admin' ? 'fa-solid fa-user-shield' : 'fa-solid fa-user-tag';
            // Re-render current page to apply new permissions if needed
            const activeLink = document.querySelector('.nav-links li.active');
            if(activeLink) {
                navigateTo(activeLink.getAttribute('data-page'));
            }
        });
    }

    // Load initial page
    navigateTo('dashboard');
    createModalContainer();
}

// Navigation
function navigateTo(pageId) {
    // Update active nav state
    navLinks.forEach(link => link.classList.remove('active'));
    document.querySelector(`[data-page="${pageId}"]`).classList.add('active');

    // Update headers
    const pageConfig = pages[pageId];
    pageTitle.textContent = translations[currentLang][pageConfig.titleKey] || pageConfig.title;
    pageSubtitle.textContent = translations[currentLang][pageConfig.subtitleKey] || pageConfig.subtitle;

    // Render content
    contentArea.innerHTML = '';
    const content = pageConfig.render();
    contentArea.appendChild(content);

    // Trigger animation
    contentArea.firstElementChild.classList.add('page-container');
    applyTranslations(); // Ensure internal text gets translated if we have keys
}

function setLanguage(lang) {
    currentLang = lang;
    document.getElementById('btn-en').className = lang === 'en' ? 'active' : '';
    document.getElementById('btn-en').style.color = lang === 'en' ? 'var(--primary-color)' : 'var(--text-secondary)';
    
    document.getElementById('btn-es').className = lang === 'es' ? 'active' : '';
    document.getElementById('btn-es').style.color = lang === 'es' ? 'var(--primary-color)' : 'var(--text-secondary)';
    
    applyTranslations();
}

// --- Dashboard View ---
function renderDashboard() {
    const container = document.createElement('div');
    
    // Stats
    const pendingCount = tasks.filter(t => t.status === 'pending').length;
    const progressCount = tasks.filter(t => t.status === 'in-progress').length;
    const completedCount = tasks.filter(t => t.status === 'completed').length;

    const statsHTML = `
        <div class="stats-grid">
            <div class="stat-card pending">
                <div class="stat-info">
                    <h3 data-i18n="lbl.pending">Pending</h3>
                    <div class="stat-value">${pendingCount}</div>
                </div>
                <div class="stat-icon"><i class="fa-solid fa-clock"></i></div>
            </div>
            <div class="stat-card progress">
                <div class="stat-info">
                    <h3 data-i18n="lbl.in-progress">In Progress</h3>
                    <div class="stat-value">${progressCount}</div>
                </div>
                <div class="stat-icon"><i class="fa-solid fa-spinner fa-spin-pulse"></i></div>
            </div>
            <div class="stat-card completed">
                <div class="stat-info">
                    <h3 data-i18n="lbl.completed">Completed</h3>
                    <div class="stat-value">${completedCount}</div>
                </div>
                <div class="stat-icon"><i class="fa-solid fa-check"></i></div>
            </div>
        </div>
        
        <div class="task-section-header">
            <h2 data-i18n="lbl.recent-reports">Recent Reports</h2>
            <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.875rem;" onclick="navigateTo('new-report')">
                <i class="fa-solid fa-plus"></i> <span data-i18n="btn.new-report">New Report</span>
            </button>
        </div>
        <div class="task-list" id="task-list-container">
            <!-- Tasks will be injected here -->
        </div>
    `;
    
    container.innerHTML = statsHTML;
    
    // Render Task List
    const taskListContainer = container.querySelector('#task-list-container');
    
    if (tasks.length === 0) {
        taskListContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-clipboard-check"></i>
                <h3 data-i18n="empty.all-caught-up">All caught up!</h3>
                <p data-i18n="empty.no-pending">There are no pending maintenance issues.</p>
            </div>
        `;
    } else {
        // Sort tasks: pending first, then in-progress, then completed. Secondary sort by timestamp (newest first).
        const sortedTasks = [...tasks].sort((a, b) => {
            const statusWeight = { 'pending': 0, 'in-progress': 1, 'completed': 2 };
            if (statusWeight[a.status] !== statusWeight[b.status]) {
                return statusWeight[a.status] - statusWeight[b.status];
            }
            return new Date(b.timestamp) - new Date(a.timestamp);
        });

        sortedTasks.forEach(task => {
            const card = document.createElement('div');
            card.className = 'task-card';
            card.setAttribute('data-status', task.status);
            card.addEventListener('click', () => openTaskModal(task));

            const formatDate = (dateString) => {
                const date = new Date(dateString);
                return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            };

            const statusText = task.status === 'in-progress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1);

            card.innerHTML = `
                <div class="task-id-room">
                    <span class="task-label" data-i18n="lbl.room">${translations[currentLang]['lbl.room'] || 'Room'}</span>
                    <span class="task-room">${task.room}</span>
                </div>
                <div class="task-content">
                    <div class="task-header-row">
                        <span class="task-title">${getTranslatedCategory(task.type)} <span data-i18n="lbl.issue">${translations[currentLang]['lbl.issue'] || 'Issue'}</span></span>
                        <span class="status-badge ${task.status}" data-i18n="lbl.${task.status}">${statusText}</span>
                    </div>
                    <p class="task-description" style="color: var(--text-secondary); margin-bottom: 0.5rem; font-size: 0.875rem;">${task.description.substring(0, 80)}${task.description.length > 80 ? '...' : ''}</p>
                    <div class="task-meta">
                        <span><i class="fa-regular fa-user"></i> ${task.reporter}</span>
                        <span><i class="fa-regular fa-calendar"></i> ${formatDate(task.timestamp)}</span>
                    </div>
                </div>
            `;
            taskListContainer.appendChild(card);
        });
    }

    return container;
}

// --- New Report Form ---
function renderNewReportForm() {
    const container = document.createElement('div');
    container.className = 'form-card';
    
    container.innerHTML = `
        <form id="new-report-form">
            <div class="form-row">
                <div class="form-group">
                    <label for="room"><i class="fa-solid fa-door-closed"></i> <span data-i18n="form.room-num">Room Number *</span></label>
                    <input type="text" id="room" required data-i18n="form.room-num" placeholder="e.g. 101, Lobby, Pool">
                </div>
                <div class="form-group">
                    <label for="reporter"><i class="fa-solid fa-user-tag"></i> <span data-i18n="form.reported-by">Reported By *</span></label>
                    <input type="text" id="reporter" required data-i18n="form.reported-by" placeholder="Your name">
                </div>
            </div>
            
            <div class="form-group">
                <label for="type"><i class="fa-solid fa-wrench"></i> <span data-i18n="form.category">Issue Category *</span></label>
                <select id="type" required>
                    <option value="" disabled selected data-i18n="form.category">Select category...</option>
                    <option value="Plumbing" data-i18n="cat.plumbing">Plumbing</option>
                    <option value="Electrical" data-i18n="cat.electrical">Electrical</option>
                    <option value="HVAC" data-i18n="cat.hvac">HVAC / AC</option>
                    <option value="Furniture" data-i18n="cat.furniture">Furniture</option>
                    <option value="Cleaning" data-i18n="cat.cleaning">Cleaning / Housekeeping</option>
                    <option value="Other" data-i18n="cat.other">Other</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="description"><i class="fa-solid fa-align-left"></i> <span data-i18n="form.desc">Description & Notes *</span></label>
                <textarea id="description" rows="4" required data-i18n="form.desc" placeholder="Describe the issue in detail..."></textarea>
            </div>
            
            <div class="form-group">
                <label><i class="fa-solid fa-camera"></i> <span data-i18n="form.photo">Photo Evidence (Optional)</span></label>
                <div class="upload-area" id="upload-area">
                    <div class="upload-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div>
                    <p class="upload-text" data-i18n="form.upload-txt">Click to upload or drag photos here</p>
                    <input type="file" id="photo-upload" style="display: none;" accept="image/*" multiple>
                </div>
                <div class="preview-container" id="preview-container"></div>
            </div>
            
            <div class="btn-group">
                <button type="button" class="btn btn-outline" id="btn-cancel" data-i18n="btn.cancel">Cancel</button>
                <button type="submit" class="btn btn-primary"><i class="fa-solid fa-paper-plane"></i> <span data-i18n="btn.submit">Submit Report</span></button>
            </div>
        </form>
    `;

    // Handle File Upload Mock
    const uploadArea = container.querySelector('#upload-area');
    const photoUpload = container.querySelector('#photo-upload');
    const previewContainer = container.querySelector('#preview-container');
    let uploadedPhotos = [];

    uploadArea.addEventListener('click', () => photoUpload.click());
    
    photoUpload.addEventListener('change', (e) => {
        if(e.target.files && e.target.files.length > 0) {
            // Mock file reading
            Array.from(e.target.files).forEach(file => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    uploadedPhotos.push(e.target.result);
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.className = 'preview-img';
                    previewContainer.appendChild(img);
                };
                reader.readAsDataURL(file);
            });
        }
    });

    // Handle Form Submission
    const form = container.querySelector('#new-report-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newTask = {
            id: 'TSK-' + Math.floor(Math.random() * 1000) + 200, // Generate random ID
            room: container.querySelector('#room').value,
            reporter: container.querySelector('#reporter').value,
            type: container.querySelector('#type').value,
            description: container.querySelector('#description').value,
            status: 'pending',
            timestamp: new Date().toISOString(),
            photos: uploadedPhotos
        };

        tasks.unshift(newTask); // Add to beginning
        saveTasks();
        
        // Show success and navigate
        alert('Report submitted successfully!');
        navigateTo('dashboard');
    });

    container.querySelector('#btn-cancel').addEventListener('click', () => {
        navigateTo('dashboard');
    });

    return container;
}


// --- Preventive Maintenance View ---
function renderPreventive() {
    const container = document.createElement('div');
    container.className = 'form-card report-container';
    container.style.maxWidth = '1000px';

    const tableRows = pmTasks.map(task => `
        <tr>
            <td><i class="fa-solid fa-screwdriver-wrench" style="color: var(--primary-color);"></i></td>
            <td><b>${task.id}</b></td>
            <td>${task.title}</td>
            <td>${task.frequency}</td>
            <td>${task.assignee}</td>
            <td><span class="status-badge" style="background: #e0f2fe; color: #0284c7;">${task.nextDue}</span></td>
            <td><button class="btn btn-outline" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" data-i18n="btn.mark-done">Mark Done</button></td>
        </tr>
    `).join('');

    container.innerHTML = `
        <div class="task-section-header">
            <h2 data-i18n="lbl.sched-tasks">Scheduled Tasks</h2>
        </div>
        <table class="report-table">
            <thead>
                <tr>
                    <th></th>
                    <th>ID</th>
                    <th data-i18n="th.task-name">Task Name</th>
                    <th data-i18n="th.freq">Frequency</th>
                    <th data-i18n="th.assigned">Assigned To</th>
                    <th data-i18n="th.next-due">Next Due</th>
                    <th data-i18n="th.action">Action</th>
                </tr>
            </thead>
            <tbody>
                ${tableRows}
            </tbody>
        </table>
    `;
    return container;
}

// --- Housekeeping View ---
function renderHousekeeping() {
    const container = document.createElement('div');
    container.className = 'stats-grid'; // Reuse grid logic
    
    let html = '';
    housekeepingRooms.forEach(room => {
        const bg = room.status === 'clean' ? 'var(--bg-card)' : '#fef2f2';
        const border = room.status === 'clean' ? 'var(--secondary-color)' : 'var(--danger-color)';
        const icon = room.status === 'clean' ? '<i class="fa-solid fa-bed" style="color: var(--secondary-color);"></i>' : '<i class="fa-solid fa-broom" style="color: var(--danger-color);"></i>';
        
        html += `
            <div class="stat-card" style="background: ${bg}; border-left: 4px solid ${border}; flex-direction: column; align-items: flex-start;">
                <div style="display: flex; justify-content: space-between; width: 100%; margin-bottom: 1rem;">
                    <h3 style="font-size: 1.5rem; font-weight: 700;"><span data-i18n="lbl.room">${translations[currentLang]['lbl.room'] || 'Room'}</span> ${room.room}</h3>
                    <div style="font-size: 1.5rem;">${icon}</div>
                </div>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    <span class="status-badge" style="background: ${room.status === 'clean' ? '#d1fae5' : '#fee2e2'}; color: ${room.status === 'clean' ? 'var(--secondary-color)' : 'var(--danger-color)'};">${room.status.toUpperCase()}</span>
                    <span class="status-badge" style="background: #f1f5f9; color: var(--text-secondary);">${room.housekeepingStatus.toUpperCase()}</span>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    return container;
}


// --- Reports View ---
function renderReports() {
    const container = document.createElement('div');
    container.className = 'form-card report-container';
    container.style.maxWidth = '1000px';

    const controlsHTML = `
        <div class="report-controls no-print" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <div style="display: flex; gap: 1rem; align-items: center;">
                <label for="report-filter" style="margin: 0;" data-i18n="lbl.filter-status">Filter Status:</label>
                <select id="report-filter" style="width: auto; padding: 0.5rem;">
                    <option value="all" data-i18n="lbl.all-tasks">All Tasks</option>
                    <option value="pending" data-i18n="lbl.pending">Pending</option>
                    <option value="in-progress" data-i18n="lbl.in-progress">In Progress</option>
                    <option value="completed" data-i18n="lbl.completed">Completed</option>
                </select>
            </div>
            <button class="btn btn-primary" id="btn-print"><i class="fa-solid fa-print"></i> <span data-i18n="btn.print">Print / Export</span></button>
        </div>
        <div id="report-table-container"></div>
    `;
    container.innerHTML = controlsHTML;

    const tableContainer = container.querySelector('#report-table-container');
    const filterSelect = container.querySelector('#report-filter');

    const renderTable = (filterStatus) => {
        let filteredTasks = tasks;
        if (filterStatus !== 'all') {
            filteredTasks = tasks.filter(t => t.status === filterStatus);
        }

        if (filteredTasks.length === 0) {
            tableContainer.innerHTML = '<div class="empty-state">No tasks found for this filter.</div>';
            return;
        }

        const tableRows = filteredTasks.map(task => {
            const date = new Date(task.timestamp).toLocaleString();
            return `
                <tr>
                    <td>${task.id}</td>
                    <td><b>${task.room}</b></td>
                    <td>${getTranslatedCategory(task.type)}</td>
                    <td>${task.reporter}</td>
                    <td>${date}</td>
                    <td><span class="status-badge ${task.status}">${task.status.toUpperCase()}</span></td>
                </tr>
            `;
        }).join('');

        tableContainer.innerHTML = `
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Task ID</th>
                        <th data-i18n="lbl.room">Room</th>
                        <th data-i18n="form.category">Category</th>
                        <th data-i18n="lbl.reporter">Reporter</th>
                        <th data-i18n="th.date-reported">Date Reported</th>
                        <th data-i18n="th.status">Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
        `;
    };

    renderTable('all');

    filterSelect.addEventListener('change', (e) => {
        renderTable(e.target.value);
    });

    container.querySelector('#btn-print').addEventListener('click', () => {
        window.print();
    });

    return container;
}


// --- Modal / Task Detail Logic ---
let activeModalTask = null;

function createModalContainer() {
    const modalHTML = `
        <div class="modal-overlay" id="task-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 id="modal-title" data-i18n="modal.task-details">Task Details</h3>
                    <button class="modal-close" id="modal-close"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <div class="modal-body" id="modal-body-content">
                    <!-- Dynamic content -->
                </div>
                <div class="modal-footer">
                    <button class="btn btn-outline" id="btn-modal-close" data-i18n="btn.close">Close</button>
                    <select id="modal-status-select" class="btn" style="width: auto; background-color: white;">
                        <option value="pending" data-i18n="lbl.pending">Pending</option>
                        <option value="in-progress" data-i18n="lbl.in-progress">In Progress</option>
                        <option value="completed" data-i18n="lbl.completed">Completed</option>
                    </select>
                    <button class="btn btn-primary" id="btn-modal-save" data-i18n="btn.save">Save Changes</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('btn-modal-close').addEventListener('click', closeModal);
    
    document.getElementById('btn-modal-save').addEventListener('click', () => {
        if (activeModalTask) {
            const newStatus = document.getElementById('modal-status-select').value;
            activeModalTask.status = newStatus;
            saveTasks();
            closeModal();
            // Refresh dashboard
            if(document.querySelector('[data-page="dashboard"]').classList.contains('active')) {
                navigateTo('dashboard');
            }
        }
    });
}

function openTaskModal(task) {
    activeModalTask = task;
    const modal = document.getElementById('task-modal');
    const bodyContent = document.getElementById('modal-body-content');
    const statusSelect = document.getElementById('modal-status-select');
    const modalTitle = document.getElementById('modal-title');

    modalTitle.textContent = `${task.id} - ${getTranslatedCategory(task.type)} ${translations[currentLang]['lbl.issue'] || 'Issue'}`;
    
    const date = new Date(task.timestamp).toLocaleString();
    
    let photosHTML = '';
    if(task.photos && task.photos.length > 0) {
        photosHTML = '<div class="preview-container">' + 
                     task.photos.map(p => `<img src="${p}" class="preview-img" style="width: 80px; height: 80px;">`).join('') + 
                     '</div>';
    }

    bodyContent.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; background: #f8fafc; padding: 1rem; border-radius: var(--radius-md);">
            <div class="modal-detail-row">
                <div class="modal-detail-label" data-i18n="lbl.room">${translations[currentLang]['lbl.room'] || 'Room Number'}</div>
                <div class="modal-detail-value" style="font-size: 1.25rem;">${task.room}</div>
            </div>
            <div class="modal-detail-row">
                <div class="modal-detail-label" data-i18n="lbl.reporter">${translations[currentLang]['lbl.reporter'] || 'Reported By'}</div>
                <div class="modal-detail-value">${task.reporter}</div>
            </div>
            <div class="modal-detail-row">
                <div class="modal-detail-label" data-i18n="lbl.date-time">${translations[currentLang]['lbl.date-time'] || 'Date/Time'}</div>
                <div class="modal-detail-value">${date}</div>
            </div>
            <div class="modal-detail-row">
                <div class="modal-detail-label" data-i18n="th.status">${translations[currentLang]['th.status'] || 'Current Status'}</div>
                <div class="modal-detail-value status-badge ${task.status}" style="display: inline-block;" data-i18n="lbl.${task.status}">${task.status}</div>
            </div>
        </div>
        
        <div class="modal-detail-row">
            <div class="modal-detail-label" data-i18n="modal.desc">${translations[currentLang]['modal.desc'] || 'Description / Notes'}</div>
            <div class="modal-detail-value" style="background: var(--bg-card); border: 1px solid var(--border-color); padding: 1rem; border-radius: var(--radius-md);">
                ${task.description}
            </div>
        </div>
        
        ${task.photos && task.photos.length > 0 ? `
        <div class="modal-detail-row" style="margin-top: 1rem;">
            <div class="modal-detail-label" data-i18n="modal.photos">${translations[currentLang]['modal.photos'] || 'Attached Photos'}</div>
            ${photosHTML}
        </div>
        ` : ''}
    `;

    // Role-based rendering
    if (currentUserRole === 'admin') {
        statusSelect.style.display = 'inline-block';
        statusSelect.value = task.status;
        document.getElementById('btn-modal-save').style.display = 'inline-flex';
    } else {
        // Staff cannot change status
        statusSelect.style.display = 'none';
        document.getElementById('btn-modal-save').style.display = 'none';
    }

    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('task-modal');
    modal.classList.remove('active');
    activeModalTask = null;
}

// Boot the app
document.addEventListener('DOMContentLoaded', init);
