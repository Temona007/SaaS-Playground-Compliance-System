// Main Application Logic
const App = {
    currentUser: null,
    currentFormTemplate: null,

    init() {
        this.checkAuth();
        this.setupEventListeners();
        this.loadPageData();
    },

    // Authentication
    checkAuth() {
        const isLoggedIn = sessionStorage.getItem('isLoggedIn');
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        if (currentPage === 'index.html' && isLoggedIn) {
            window.location.href = 'dashboard.html';
            return;
        }
        
        if (currentPage !== 'index.html' && !isLoggedIn) {
            window.location.href = 'index.html';
            return;
        }

        if (isLoggedIn) {
            this.currentUser = DemoData.getUser();
            this.updateUserDisplay();
        }
    },

    updateUserDisplay() {
        const userInitials = document.getElementById('userInitials');
        if (userInitials && this.currentUser) {
            userInitials.textContent = this.currentUser.initials;
        }
    },

    // Event Listeners
    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => this.handleLogout(e));
        }

        // Properties
        const addPropertyBtn = document.getElementById('addPropertyBtn');
        if (addPropertyBtn) {
            addPropertyBtn.addEventListener('click', () => this.openPropertyModal());
        }

        const propertyForm = document.getElementById('propertyForm');
        if (propertyForm) {
            propertyForm.addEventListener('submit', (e) => this.handleAddProperty(e));
        }

        const closePropertyModal = document.getElementById('closePropertyModal');
        const cancelPropertyBtn = document.getElementById('cancelPropertyBtn');
        if (closePropertyModal) {
            closePropertyModal.addEventListener('click', () => this.closePropertyModal());
        }
        if (cancelPropertyBtn) {
            cancelPropertyBtn.addEventListener('click', () => this.closePropertyModal());
        }

        // Property search and filter
        const propertySearch = document.getElementById('propertySearch');
        const statusFilter = document.getElementById('statusFilter');
        if (propertySearch) {
            propertySearch.addEventListener('input', () => this.filterProperties());
        }
        if (statusFilter) {
            statusFilter.addEventListener('change', () => this.filterProperties());
        }

        // Forms
        const newFormBtn = document.getElementById('newFormBtn');
        if (newFormBtn) {
            newFormBtn.addEventListener('click', () => this.openNewFormModal());
        }

        const formSubmissionForm = document.getElementById('formSubmissionForm');
        if (formSubmissionForm) {
            formSubmissionForm.addEventListener('submit', (e) => this.handleFormSubmission(e));
        }

        const closeFormModal = document.getElementById('closeFormModal');
        const cancelFormBtn = document.getElementById('cancelFormBtn');
        if (closeFormModal) {
            closeFormModal.addEventListener('click', () => this.closeFormModal());
        }
        if (cancelFormBtn) {
            cancelFormBtn.addEventListener('click', () => this.closeFormModal());
        }

        // Form tabs
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn));
        });

        // Reports
        const generateReportBtn = document.getElementById('generateReportBtn');
        if (generateReportBtn) {
            generateReportBtn.addEventListener('click', () => this.openReportModal());
        }

        const reportForm = document.getElementById('reportForm');
        if (reportForm) {
            reportForm.addEventListener('submit', (e) => this.handleGenerateReport(e));
        }

        const closeReportModal = document.getElementById('closeReportModal');
        const cancelReportBtn = document.getElementById('cancelReportBtn');
        if (closeReportModal) {
            closeReportModal.addEventListener('click', () => this.closeReportModal());
        }
        if (cancelReportBtn) {
            cancelReportBtn.addEventListener('click', () => this.closeReportModal());
        }

        // Modal backdrop click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.remove('active');
            }
        });
    },

    // Login
    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Demo: Accept any credentials
        if (email && password) {
            sessionStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'dashboard.html';
        }
    },

    handleLogout(e) {
        e.preventDefault();
        sessionStorage.removeItem('isLoggedIn');
        window.location.href = 'index.html';
    },

    // Page Data Loading
    loadPageData() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        if (currentPage === 'dashboard.html') {
            this.loadDashboard();
        } else if (currentPage === 'properties.html') {
            this.loadProperties();
        } else if (currentPage === 'forms.html') {
            this.loadForms();
        } else if (currentPage === 'reports.html') {
            this.loadReports();
        }
    },

    // Dashboard
    loadDashboard() {
        const properties = DemoData.getProperties();
        const completedForms = DemoData.getCompletedForms();
        const reports = DemoData.getReports();

        // Update stats
        document.getElementById('totalProperties').textContent = properties.length;
        document.getElementById('totalForms').textContent = completedForms.length;
        document.getElementById('totalReports').textContent = reports.length;

        // Calculate compliance rate (demo calculation)
        const activeProperties = properties.filter(p => p.status === 'active').length;
        const complianceRate = activeProperties > 0 ? Math.round((activeProperties / properties.length) * 100) : 0;
        document.getElementById('complianceRate').textContent = complianceRate + '%';

        // Load recent activity
        this.loadRecentActivity();

        // Load properties preview
        this.loadPropertiesPreview();
    },

    loadRecentActivity() {
        const completedForms = DemoData.getCompletedForms();
        const recentForms = completedForms.slice(-5).reverse();
        const container = document.getElementById('recentActivity');

        if (!container) return;

        if (recentForms.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>No recent activity</p></div>';
            return;
        }

        container.innerHTML = recentForms.map(form => {
            const template = DemoData.getFormTemplate(form.templateId);
            const property = DemoData.getProperties().find(p => p.id === form.propertyId);
            const date = new Date(form.completedAt).toLocaleDateString();
            
            return `
                <div class="activity-item">
                    <div class="activity-icon">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M9 2H4C3.46957 2 2.96086 2.21071 2.58579 2.58579C2.21071 2.96086 2 3.46957 2 4V16C2 16.5304 2.21071 17.0391 2.58579 17.4142C2.96086 17.7893 3.46957 18 4 18H16C16.5304 18 17.0391 17.7893 17.4142 17.4142C17.7893 17.0391 18 16.5304 18 16V7L11 0H4Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M11 0V7H18" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div class="activity-content">
                        <h4>${template ? template.name : 'Form'} completed</h4>
                        <p>${property ? property.name : 'No property'}</p>
                    </div>
                    <div class="activity-time">${date}</div>
                </div>
            `;
        }).join('');
    },

    loadPropertiesPreview() {
        const properties = DemoData.getProperties().slice(0, 3);
        const container = document.getElementById('propertiesPreview');

        if (!container) return;

        if (properties.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>No properties</p></div>';
            return;
        }

        container.innerHTML = properties.map(property => `
            <div class="property-preview-item">
                <h4>${property.name}</h4>
                <p>${property.type.replace('-', ' ')} • ${property.status}</p>
            </div>
        `).join('');
    },

    // Properties
    loadProperties() {
        const properties = DemoData.getProperties();
        const container = document.getElementById('propertiesGrid');

        if (!container) return;

        if (properties.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No properties found</h3><p>Add your first property to get started</p></div>';
            return;
        }

        container.innerHTML = properties.map(property => `
            <div class="property-card">
                <div class="property-card-header">
                    <div>
                        <h3>${property.name}</h3>
                    </div>
                    <span class="status-badge ${property.status}">${property.status}</span>
                </div>
                <div class="property-card-body">
                    <p>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style="display: inline;">
                            <path d="M8 8.5C8.82843 8.5 9.5 7.82843 9.5 7C9.5 6.17157 8.82843 5.5 8 5.5C7.17157 5.5 6.5 6.17157 6.5 7C6.5 7.82843 7.17157 8.5 8 8.5Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M2.5 7C2.5 4.51472 4.51472 2 7 2H9C11.4853 2 14 4.51472 14 7C14 9.48528 11.4853 12 9 12H7C4.51472 12 2.5 9.48528 2.5 7Z" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        ${property.address}
                    </p>
                    <p>${property.description || 'No description'}</p>
                </div>
                <div class="property-card-footer">
                    <span class="property-type">${property.type.replace('-', ' ')}</span>
                    <div class="property-actions">
                        <button class="btn btn-icon-only btn-secondary" title="View Details">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 10C9.10457 10 10 9.10457 10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10Z" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M1.33333 8C1.33333 8 3.33333 4 8 4C12.6667 4 14.6667 8 14.6667 8C14.6667 8 12.6667 12 8 12C3.33333 12 1.33333 8 1.33333 8Z" stroke="currentColor" stroke-width="1.5"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    },

    filterProperties() {
        const searchTerm = document.getElementById('propertySearch')?.value.toLowerCase() || '';
        const statusFilter = document.getElementById('statusFilter')?.value || '';
        const properties = DemoData.getProperties();
        
        const filtered = properties.filter(property => {
            const matchesSearch = !searchTerm || 
                property.name.toLowerCase().includes(searchTerm) ||
                property.address.toLowerCase().includes(searchTerm);
            const matchesStatus = !statusFilter || property.status === statusFilter;
            return matchesSearch && matchesStatus;
        });

        const container = document.getElementById('propertiesGrid');
        if (!container) return;

        if (filtered.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No properties found</h3><p>Try adjusting your search or filters</p></div>';
            return;
        }

        container.innerHTML = filtered.map(property => `
            <div class="property-card">
                <div class="property-card-header">
                    <div>
                        <h3>${property.name}</h3>
                    </div>
                    <span class="status-badge ${property.status}">${property.status}</span>
                </div>
                <div class="property-card-body">
                    <p>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style="display: inline;">
                            <path d="M8 8.5C8.82843 8.5 9.5 7.82843 9.5 7C9.5 6.17157 8.82843 5.5 8 5.5C7.17157 5.5 6.5 6.17157 6.5 7C6.5 7.82843 7.17157 8.5 8 8.5Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M2.5 7C2.5 4.51472 4.51472 2 7 2H9C11.4853 2 14 4.51472 14 7C14 9.48528 11.4853 12 9 12H7C4.51472 12 2.5 9.48528 2.5 7Z" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        ${property.address}
                    </p>
                    <p>${property.description || 'No description'}</p>
                </div>
                <div class="property-card-footer">
                    <span class="property-type">${property.type.replace('-', ' ')}</span>
                    <div class="property-actions">
                        <button class="btn btn-icon-only btn-secondary" title="View Details">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 10C9.10457 10 10 9.10457 10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10Z" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M1.33333 8C1.33333 8 3.33333 4 8 4C12.6667 4 14.6667 8 14.6667 8C14.6667 8 12.6667 12 8 12C3.33333 12 1.33333 8 1.33333 8Z" stroke="currentColor" stroke-width="1.5"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    },

    openPropertyModal() {
        const modal = document.getElementById('propertyModal');
        if (modal) {
            modal.classList.add('active');
            document.getElementById('propertyForm').reset();
        }
    },

    closePropertyModal() {
        const modal = document.getElementById('propertyModal');
        if (modal) {
            modal.classList.remove('active');
        }
    },

    handleAddProperty(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const property = {
            name: formData.get('name'),
            address: formData.get('address'),
            type: formData.get('type'),
            status: formData.get('status'),
            description: formData.get('description')
        };

        DemoData.addProperty(property);
        this.closePropertyModal();
        this.loadProperties();
        
        // Show success message (you could add a toast notification here)
        alert('Property added successfully!');
    },

    // Forms
    loadForms() {
        this.loadAvailableForms();
        this.loadCompletedForms();
    },

    loadAvailableForms() {
        const templates = DemoData.getFormTemplates();
        const container = document.getElementById('availableFormsGrid');

        if (!container) return;

        if (templates.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No forms available</h3></div>';
            return;
        }

        container.innerHTML = templates.map(template => `
            <div class="form-card" onclick="App.openFormModal('${template.id}')">
                <div class="form-card-header">
                    <div class="form-card-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M9 5C9 4.46957 9.21071 3.96086 9.58579 3.58579C9.96086 3.21071 10.4696 3 11 3H13C13.5304 3 14.0391 3.21071 14.4142 3.58579C14.7893 3.96086 15 4.46957 15 5C15 5.53043 14.7893 6.03914 14.4142 6.41421C14.0391 6.78929 13.5304 7 13 7H11C10.4696 7 9.96086 6.78929 9.58579 6.41421C9.21071 6.03914 9 5.53043 9 5Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M9 12H15M9 16H15" stroke="white" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </div>
                    <h3>${template.name}</h3>
                </div>
                <div class="form-card-body">
                    <p>${template.description}</p>
                </div>
                <div class="form-card-footer">
                    <span class="form-meta">${template.fields.length} fields</span>
                    <button class="btn btn-primary btn-sm">Start Form</button>
                </div>
            </div>
        `).join('');
    },

    loadCompletedForms() {
        const completedForms = DemoData.getCompletedForms();
        const container = document.getElementById('completedFormsList');

        if (!container) return;

        if (completedForms.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No completed forms</h3><p>Complete a form to see it here</p></div>';
            return;
        }

        container.innerHTML = completedForms.reverse().map(form => {
            const template = DemoData.getFormTemplate(form.templateId);
            const property = DemoData.getProperties().find(p => p.id === form.propertyId);
            const date = new Date(form.completedAt).toLocaleDateString();
            
            return `
                <div class="completed-form-item">
                    <div class="completed-form-info">
                        <h4>${template ? template.name : 'Form'}</h4>
                        <p>${property ? property.name : 'No property'} • Completed ${date}</p>
                    </div>
                    <div class="completed-form-date">
                        <button class="btn btn-secondary btn-sm">View</button>
                    </div>
                </div>
            `;
        }).join('');
    },

    openFormModal(templateId) {
        const template = DemoData.getFormTemplate(templateId);
        if (!template) return;

        this.currentFormTemplate = template;
        const modal = document.getElementById('formModal');
        const title = document.getElementById('formModalTitle');
        const container = document.getElementById('formFieldsContainer');

        if (title) title.textContent = template.name;
        if (container) {
            // Add property selector
            const properties = DemoData.getProperties();
            container.innerHTML = `
                <div class="form-group">
                    <label for="formProperty">Select Property *</label>
                    <select id="formProperty" name="propertyId" required>
                        <option value="">Choose a property</option>
                        ${properties.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
                    </select>
                </div>
            `;

            // Add form fields
            template.fields.forEach(field => {
                let fieldHTML = '';
                if (field.type === 'select') {
                    fieldHTML = `
                        <div class="form-group">
                            <label for="${field.id}">${field.label}${field.required ? ' *' : ''}</label>
                            <select id="${field.id}" name="${field.id}" ${field.required ? 'required' : ''}>
                                <option value="">Select an option</option>
                                ${field.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                            </select>
                        </div>
                    `;
                } else if (field.type === 'textarea') {
                    fieldHTML = `
                        <div class="form-group">
                            <label for="${field.id}">${field.label}${field.required ? ' *' : ''}</label>
                            <textarea id="${field.id}" name="${field.id}" rows="4" ${field.required ? 'required' : ''}></textarea>
                        </div>
                    `;
                } else {
                    fieldHTML = `
                        <div class="form-group">
                            <label for="${field.id}">${field.label}${field.required ? ' *' : ''}</label>
                            <input type="${field.type}" id="${field.id}" name="${field.id}" ${field.required ? 'required' : ''}>
                        </div>
                    `;
                }
                container.innerHTML += fieldHTML;
            });
        }

        if (modal) modal.classList.add('active');
    },

    closeFormModal() {
        const modal = document.getElementById('formModal');
        if (modal) {
            modal.classList.remove('active');
            this.currentFormTemplate = null;
        }
    },

    handleFormSubmission(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const propertyId = formData.get('propertyId');
        
        if (!propertyId) {
            alert('Please select a property');
            return;
        }

        const formDataObj = {};
        this.currentFormTemplate.fields.forEach(field => {
            formDataObj[field.id] = formData.get(field.id);
        });

        const completedForm = {
            templateId: this.currentFormTemplate.id,
            propertyId: propertyId,
            data: formDataObj
        };

        DemoData.addCompletedForm(completedForm);
        this.closeFormModal();
        this.loadForms();
        
        alert('Form submitted successfully!');
    },

    switchTab(btn) {
        const tabs = document.querySelectorAll('.tab-btn');
        const contents = document.querySelectorAll('.tab-content');
        const tabName = btn.dataset.tab;

        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));

        btn.classList.add('active');
        if (tabName === 'available') {
            document.getElementById('availableForms').classList.add('active');
        } else {
            document.getElementById('completedForms').classList.add('active');
        }
    },

    // Reports
    loadReports() {
        const reports = DemoData.getReports();
        const container = document.getElementById('reportsGrid');
        const propertySelect = document.getElementById('reportProperty');

        // Populate property select
        if (propertySelect) {
            const properties = DemoData.getProperties();
            propertySelect.innerHTML = '<option value="">All Properties</option>' +
                properties.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
        }

        if (!container) return;

        if (reports.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No reports generated</h3><p>Generate your first report to get started</p></div>';
            return;
        }

        container.innerHTML = reports.reverse().map(report => {
            const property = report.propertyId ? DemoData.getProperties().find(p => p.id === report.propertyId) : null;
            const date = new Date(report.createdAt).toLocaleDateString();
            
            return `
                <div class="report-card">
                    <div class="report-card-header">
                        <h3>${report.name}</h3>
                        <span class="report-type-badge">${report.type}</span>
                    </div>
                    <div class="report-card-body">
                        <p><strong>Property:</strong> ${property ? property.name : 'All Properties'}</p>
                        <p><strong>Generated:</strong> ${date}</p>
                        ${report.data ? `<p><strong>Summary:</strong> ${JSON.stringify(report.data).substring(0, 100)}...</p>` : ''}
                    </div>
                    <div class="report-card-footer">
                        <span class="report-date">${date}</span>
                        <button class="btn btn-primary btn-sm" onclick="App.downloadReport('${report.id}')">Download</button>
                    </div>
                </div>
            `;
        }).join('');
    },

    openReportModal() {
        const modal = document.getElementById('reportModal');
        if (modal) {
            modal.classList.add('active');
            document.getElementById('reportForm').reset();
        }
    },

    closeReportModal() {
        const modal = document.getElementById('reportModal');
        if (modal) {
            modal.classList.remove('active');
        }
    },

    handleGenerateReport(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const report = {
            name: formData.get('name'),
            type: formData.get('type'),
            propertyId: formData.get('propertyId') || null,
            startDate: formData.get('startDate') || null,
            endDate: formData.get('endDate') || null,
            data: {
                generated: new Date().toISOString(),
                type: formData.get('type')
            }
        };

        DemoData.addReport(report);
        this.closeReportModal();
        this.loadReports();
        
        alert('Report generated successfully!');
    },

    downloadReport(reportId) {
        const report = DemoData.getReports().find(r => r.id === reportId);
        if (!report) return;

        const reportText = `
COMPLIANCE SYSTEM REPORT
========================

Report Name: ${report.name}
Type: ${report.type}
Generated: ${new Date(report.createdAt).toLocaleString()}
Property: ${report.propertyId ? DemoData.getProperties().find(p => p.id === report.propertyId)?.name || 'N/A' : 'All Properties'}

Data:
${JSON.stringify(report.data, null, 2)}
        `;

        const blob = new Blob([reportText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${report.name.replace(/\s+/g, '_')}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    }
};

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}
