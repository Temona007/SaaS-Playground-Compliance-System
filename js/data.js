// Demo Data Storage
const DemoData = {
    // Initialize demo data if not exists
    init() {
        if (!localStorage.getItem('complianceSystemData')) {
            const initialData = {
                properties: [
                    {
                        id: '1',
                        name: 'Central Park Playground',
                        address: '123 Main Street, City, State 12345',
                        type: 'playground',
                        status: 'active',
                        description: 'Main community playground with modern equipment',
                        createdAt: new Date('2024-01-15').toISOString()
                    },
                    {
                        id: '2',
                        name: 'Riverside Sports Complex',
                        address: '456 River Road, City, State 12345',
                        type: 'sports-facility',
                        status: 'active',
                        description: 'Multi-purpose sports facility with courts and fields',
                        createdAt: new Date('2024-02-01').toISOString()
                    },
                    {
                        id: '3',
                        name: 'Sunset Park Recreation Area',
                        address: '789 Sunset Boulevard, City, State 12345',
                        type: 'recreation-area',
                        status: 'pending',
                        description: 'New recreation area under development',
                        createdAt: new Date('2024-02-20').toISOString()
                    },
                    {
                        id: '4',
                        name: 'Oakwood Community Park',
                        address: '321 Oakwood Drive, City, State 12345',
                        type: 'park',
                        status: 'active',
                        description: 'Large community park with walking trails',
                        createdAt: new Date('2024-01-10').toISOString()
                    }
                ],
                formTemplates: [
                    {
                        id: '1',
                        name: 'Safety Inspection Form',
                        description: 'Comprehensive safety inspection checklist for playground equipment and facilities',
                        category: 'safety',
                        fields: [
                            { id: 'f1', type: 'text', label: 'Inspector Name', required: true },
                            { id: 'f2', type: 'date', label: 'Inspection Date', required: true },
                            { id: 'f3', type: 'select', label: 'Overall Condition', required: true, options: ['Excellent', 'Good', 'Fair', 'Poor', 'Critical'] },
                            { id: 'f4', type: 'textarea', label: 'Equipment Condition Notes', required: false },
                            { id: 'f5', type: 'select', label: 'Safety Hazards Found', required: true, options: ['None', 'Minor', 'Moderate', 'Major', 'Critical'] },
                            { id: 'f6', type: 'textarea', label: 'Hazard Details', required: false },
                            { id: 'f7', type: 'select', label: 'Action Required', required: true, options: ['None', 'Maintenance', 'Repair', 'Replacement', 'Immediate Closure'] }
                        ]
                    },
                    {
                        id: '2',
                        name: 'Equipment Maintenance Log',
                        description: 'Track maintenance activities and equipment status',
                        category: 'maintenance',
                        fields: [
                            { id: 'f1', type: 'text', label: 'Maintenance Technician', required: true },
                            { id: 'f2', type: 'date', label: 'Maintenance Date', required: true },
                            { id: 'f3', type: 'select', label: 'Equipment Type', required: true, options: ['Swings', 'Slides', 'Climbing Equipment', 'Seating', 'Surfacing', 'Other'] },
                            { id: 'f4', type: 'text', label: 'Equipment ID/Name', required: true },
                            { id: 'f5', type: 'select', label: 'Maintenance Type', required: true, options: ['Routine Inspection', 'Cleaning', 'Repair', 'Replacement', 'Upgrade'] },
                            { id: 'f6', type: 'textarea', label: 'Work Performed', required: true },
                            { id: 'f7', type: 'select', label: 'Status After Maintenance', required: true, options: ['Operational', 'Needs Further Work', 'Out of Service'] }
                        ]
                    },
                    {
                        id: '3',
                        name: 'Incident Report Form',
                        description: 'Document incidents and accidents at the facility',
                        category: 'incident',
                        fields: [
                            { id: 'f1', type: 'text', label: 'Reported By', required: true },
                            { id: 'f2', type: 'datetime-local', label: 'Incident Date & Time', required: true },
                            { id: 'f3', type: 'select', label: 'Incident Type', required: true, options: ['Injury', 'Property Damage', 'Vandalism', 'Near Miss', 'Other'] },
                            { id: 'f4', type: 'textarea', label: 'Incident Description', required: true },
                            { id: 'f5', type: 'select', label: 'Severity', required: true, options: ['Minor', 'Moderate', 'Serious', 'Critical'] },
                            { id: 'f6', type: 'textarea', label: 'Actions Taken', required: false },
                            { id: 'f7', type: 'select', label: 'Follow-up Required', required: true, options: ['No', 'Yes - Investigation', 'Yes - Corrective Action', 'Yes - Both'] }
                        ]
                    },
                    {
                        id: '4',
                        name: 'Compliance Audit Checklist',
                        description: 'Comprehensive compliance audit for regulatory requirements',
                        category: 'compliance',
                        fields: [
                            { id: 'f1', type: 'text', label: 'Auditor Name', required: true },
                            { id: 'f2', type: 'date', label: 'Audit Date', required: true },
                            { id: 'f3', type: 'select', label: 'Compliance Status', required: true, options: ['Fully Compliant', 'Mostly Compliant', 'Partially Compliant', 'Non-Compliant'] },
                            { id: 'f4', type: 'textarea', label: 'Compliance Areas Checked', required: true },
                            { id: 'f5', type: 'textarea', label: 'Non-Compliance Issues', required: false },
                            { id: 'f6', type: 'textarea', label: 'Recommendations', required: false },
                            { id: 'f7', type: 'date', label: 'Next Audit Due Date', required: false }
                        ]
                    }
                ],
                completedForms: [],
                reports: [
                    {
                        id: '1',
                        name: 'Monthly Compliance Summary - January 2024',
                        type: 'compliance',
                        propertyId: '1',
                        createdAt: new Date('2024-01-31').toISOString(),
                        data: {
                            totalInspections: 12,
                            complianceRate: 95,
                            issuesFound: 3,
                            resolvedIssues: 2
                        }
                    },
                    {
                        id: '2',
                        name: 'Property Overview - Q1 2024',
                        type: 'property',
                        propertyId: null,
                        createdAt: new Date('2024-03-31').toISOString(),
                        data: {
                            totalProperties: 4,
                            activeProperties: 3,
                            totalFormsCompleted: 28,
                            averageComplianceRate: 92
                        }
                    }
                ],
                user: {
                    email: 'demo@example.com',
                    name: 'John Doe',
                    initials: 'JD'
                }
            };
            localStorage.setItem('complianceSystemData', JSON.stringify(initialData));
        }
    },

    // Get all data
    getData() {
        return JSON.parse(localStorage.getItem('complianceSystemData') || '{}');
    },

    // Save data
    saveData(data) {
        localStorage.setItem('complianceSystemData', JSON.stringify(data));
    },

    // Properties
    getProperties() {
        return this.getData().properties || [];
    },

    addProperty(property) {
        const data = this.getData();
        property.id = Date.now().toString();
        property.createdAt = new Date().toISOString();
        data.properties = data.properties || [];
        data.properties.push(property);
        this.saveData(data);
        return property;
    },

    // Form Templates
    getFormTemplates() {
        return this.getData().formTemplates || [];
    },

    getFormTemplate(id) {
        return this.getFormTemplates().find(template => template.id === id);
    },

    // Completed Forms
    getCompletedForms() {
        return this.getData().completedForms || [];
    },

    addCompletedForm(form) {
        const data = this.getData();
        form.id = Date.now().toString();
        form.completedAt = new Date().toISOString();
        data.completedForms = data.completedForms || [];
        data.completedForms.push(form);
        this.saveData(data);
        return form;
    },

    // Reports
    getReports() {
        return this.getData().reports || [];
    },

    addReport(report) {
        const data = this.getData();
        report.id = Date.now().toString();
        report.createdAt = new Date().toISOString();
        data.reports = data.reports || [];
        data.reports.push(report);
        this.saveData(data);
        return report;
    },

    // User
    getUser() {
        return this.getData().user || { email: 'demo@example.com', name: 'Demo User', initials: 'DU' };
    }
};

// Initialize demo data on load
DemoData.init();
