import { FileText, CheckCircle, Clock, Shovel, Droplets, Calculator, ShieldCheck, Info, AlertCircle, Building2, HardHat, GraduationCap, ExternalLink } from 'lucide-react';
import React from 'react';

// Service to route mapping
export const serviceRoutes = {
    'noc': '/noc-portal',
    'rig': '/rig-registration',
    'meter': '/meter-registration-system',
    'drilling': '/borewell-drilling-permission',
    'well-conversion': '/well-conversion',
    'emergency': '/emergency-noc',
    'tanker': '/tanker-transport-noc',
    'violation': '/violation-regularization',
    'renewal': '/renewal',
    'compliance': '/compliance',
    'payment': '/payment',
    'status': '/dashboard'
};

// Service-specific document requirements
export const serviceDocuments = {
    'noc': [
        { name: 'Land Ownership / Lease Deed', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Site Plan (KML / Geo-tagged)', required: true, format: 'KML/PDF', maxSize: '10 MB' },
        { name: 'Existing Well Photographs', required: true, format: 'JPG/PNG', maxSize: '2 MB each' },
        { name: 'Water Balance Diagram', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Rainwater Harvesting Plan', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Undertaking Affidavit', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'MSME Certificate', required: false, format: 'PDF', maxSize: '2 MB', note: 'If applicable' },
        { name: 'SPCB Consent', required: false, format: 'PDF', maxSize: '5 MB', note: 'If applicable' },
        { name: 'Hydrogeological Report', required: true, format: 'PDF', maxSize: '10 MB' },
        { name: 'Bharat Kosh Receipt', required: false, format: 'PDF', maxSize: '2 MB', note: 'After payment' }
    ],
    'rig': [
        { name: 'Rig Registration Certificate', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Operator License', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'Rig Photographs', required: true, format: 'JPG/PNG', maxSize: '2 MB each' },
        { name: 'Insurance Certificate', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'Previous Work Certificates', required: false, format: 'PDF', maxSize: '5 MB' }
    ],
    'meter': [
        { name: 'Meter Purchase Invoice', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'Meter Calibration Certificate', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'Installation Location Photo', required: true, format: 'JPG/PNG', maxSize: '2 MB' },
        { name: 'NOC Reference Number', required: true, format: 'Text', note: 'Link to existing NOC' },
        { name: 'Installation Report', required: true, format: 'PDF', maxSize: '5 MB' }
    ],
    'drilling': [
        { name: 'Land Ownership Proof', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Site Location Map', required: true, format: 'KML/PDF', maxSize: '10 MB' },
        { name: 'Drilling Plan', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Rig Operator License', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'Environmental Clearance', required: false, format: 'PDF', maxSize: '5 MB', note: 'If applicable' }
    ],
    'well-conversion': [
        { name: 'Existing Well Certificate', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Conversion Plan', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Site Photographs', required: true, format: 'JPG/PNG', maxSize: '2 MB each' },
        { name: 'Technical Feasibility Report', required: true, format: 'PDF', maxSize: '10 MB' }
    ],
    'emergency': [
        { name: 'Emergency Justification Letter', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'Supporting Documents', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Site Location', required: true, format: 'KML/PDF', maxSize: '10 MB' },
        { name: 'Temporary Use Undertaking', required: true, format: 'PDF', maxSize: '2 MB' }
    ],
    'tanker': [
        { name: 'Vehicle Registration Certificate', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'Tanker Capacity Certificate', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'Route Map', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Source NOC', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Destination Permission', required: true, format: 'PDF', maxSize: '5 MB' }
    ],
    'violation': [
        { name: 'Notice Copy', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Violation Details', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Rectification Plan', required: true, format: 'PDF', maxSize: '10 MB' },
        { name: 'Penalty Payment Receipt', required: true, format: 'PDF', maxSize: '2 MB' },
        { name: 'Compliance Undertaking', required: true, format: 'PDF', maxSize: '2 MB' }
    ],
    'renewal': [
        { name: 'Existing NOC Copy', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Compliance Certificate', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Updated Site Plan', required: false, format: 'PDF', maxSize: '10 MB', note: 'If changed' },
        { name: 'Meter Reading Reports', required: true, format: 'PDF', maxSize: '5 MB' },
        { name: 'Renewal Application Form', required: true, format: 'PDF', maxSize: '2 MB' }
    ]
};

// Predefined quick questions
export const quickQuestions = [
    { id: 'noc-apply', text: 'Apply for Groundwater NOC', icon: <FileText size={16} />, workflow: 'noc' },
    { id: 'eligibility', text: 'Check Eligibility before Applying', icon: <CheckCircle size={16} />, workflow: 'eligibility' },
    { id: 'status', text: 'Track Application Status', icon: <Clock size={16} />, workflow: 'status' },
    { id: 'rig-reg', text: 'Rig / Drilling Machine Registration', icon: <Shovel size={16} />, workflow: 'rig' },
    { id: 'meter-reg', text: 'Water Flow Meter Registration', icon: <Droplets size={16} />, workflow: 'meter' },
    { id: 'payment', text: 'Payment & Charges', icon: <Calculator size={16} />, workflow: 'payment' },
    { id: 'compliance', text: 'Compliance & Monitoring', icon: <ShieldCheck size={16} />, workflow: 'compliance' },
    { id: 'expert', text: 'Talk to Groundwater Expert', icon: <Info size={16} />, workflow: 'expert' }
];

export const workflowMessages = {
    noc: {
        text: 'Great! Let\'s start your NOC application process.\n\n**Step 1: Purpose of Water Use**\n\nPlease select the purpose:',
        buttons: [
            { text: 'Industrial', value: 'industrial', icon: <Building2 size={16} /> },
            { text: 'Infrastructure / Construction', value: 'infrastructure', icon: <HardHat size={16} /> },
            { text: 'Mining', value: 'mining', icon: <Shovel size={16} /> },
            { text: 'Commercial', value: 'commercial', icon: <GraduationCap size={16} /> },
            { text: 'Drinking Water Supply', value: 'drinking', icon: <Droplets size={16} /> },
            { text: 'Packaged Drinking Water', value: 'packaged', icon: <Droplets size={16} /> }
        ]
    },
    eligibility: {
        text: 'Let me check your eligibility for NOC.\n\nPlease provide:\n1. State\n2. District\n3. Block / Tehsil\n4. Village / Ward\n\nOr type your location details.',
        buttons: []
    },
    status: {
        text: 'To track your application status, please provide:\n\n• Application ID (e.g., RJ-NOC-2024-001)\nOR\n• Registered Mobile Number\n\nType your Application ID or mobile number.',
        buttons: []
    },
    rig: {
        text: 'I can help you register your drilling rig. Please provide:\n\n1. Rig registration number (if any)\n2. Rig type\n3. Operator details\n\nWould you like to start the registration?',
        buttons: [
            { text: 'Start Rig Registration', value: 'start-rig', icon: <Shovel size={16} /> }
        ]
    },
    meter: {
        text: 'I can help you register your water flow meter. Please provide:\n\n1. Meter model and make\n2. Installation location\n3. NOC reference number\n\nWould you like to proceed?',
        buttons: [
            { text: 'Start Meter Registration', value: 'start-meter', icon: <Droplets size={16} /> }
        ]
    },
    payment: {
        text: '**Fee Structure for Groundwater NOC:**\n\n• Processing Fee: ₹500 - ₹5,000 (based on category)\n• Advance Groundwater Charge: As per zone and quantity\n• Penalty (if applicable): As per violation\n\nWould you like to:\n1. Calculate your charges\n2. Make a payment\n3. View payment history',
        buttons: [
            { text: 'Calculate Charges', value: 'calculate', icon: <Calculator size={16} /> },
            { text: 'Make Payment', value: 'pay', icon: <CheckCircle size={16} /> }
        ]
    },
    compliance: {
        text: '**Compliance Requirements:**\n\nAfter NOC approval, you must:\n\n✔ Install Water Flow Meter\n✔ Submit monthly abstraction data\n✔ Annual renewal\n✔ Maintain compliance records\n\nWhat would you like to do?',
        buttons: [
            { text: 'Register Water Meter', value: 'register-meter', icon: <Droplets size={16} /> },
            { text: 'Upload Monthly Data', value: 'upload-data', icon: <FileText size={16} /> },
            { text: 'Apply for Renewal', value: 'renewal', icon: <Clock size={16} /> }
        ]
    }
};

const defaultConfig = {
    serviceRoutes,
    serviceDocuments,
    quickQuestions,
    workflowMessages,
    title: 'Groundwater Assistant',
    subtitle: 'Rajasthan Groundwater Authority',
    initialMessage: '👋 Welcome to Rajasthan Groundwater Authority Assistant!\n\nI can help you with:\n• Applying for NOC\n• Checking eligibility\n• Tracking applications\n• Understanding regulations\n• And much more!\n\nHow can I assist you today?',
    theme: {
        primaryColor: '#3b82f6',
        secondaryColor: '#2563eb',
        backgroundColor: '#ffffff',
        headerTextColor: '#ffffff',
        botMessageColor: '#ffffff',
        botMessageTextColor: '#1e293b',
        userMessageColor: '#3b82f6',
        userMessageTextColor: '#ffffff',
        closeButtonColor: '#ef4444', // Red as requested
        fontFamily: 'inherit', // Default to parent font or can be set to specific
    }
};

export default defaultConfig;
