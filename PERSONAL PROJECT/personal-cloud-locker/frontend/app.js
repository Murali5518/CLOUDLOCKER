// API Base URL - change this to your backend URL when deploying
const API_BASE = 'http://localhost:5000/api';

// Utility functions
function showMessage(message, type = 'success') {
    const messageDiv = document.getElementById('message');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = type;
        setTimeout(() => {
            messageDiv.textContent = '';
            messageDiv.className = '';
        }, 5000);
    }
}

function getToken() {
    return localStorage.getItem('token');
}

function setToken(token) {
    localStorage.setItem('token', token);
}

function removeToken() {
    localStorage.removeItem('token');
}

function isLoggedIn() {
    return !!getToken();
}

function redirectToDashboard() {
    window.location.href = 'dashboard.html';
}

function redirectToLogin() {
    window.location.href = 'login.html';
}

// API call helper
async function apiCall(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    const token = getToken();

    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        }
    };

    const response = await fetch(url, { ...defaultOptions, ...options });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
    }

    return data;
}

// Authentication functions
async function signup(email, password) {
    try {
        const data = await apiCall('/auth/signup', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        setToken(data.token);
        showMessage('Account created successfully!');
        setTimeout(() => redirectToDashboard(), 1000);
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function login(email, password) {
    try {
        const data = await apiCall('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        setToken(data.token);
        showMessage('Login successful!');
        setTimeout(() => redirectToDashboard(), 1000);
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

function logout() {
    removeToken();
    redirectToLogin();
}

// Data management functions
async function loadPhones() {
    try {
        const phones = await apiCall('/data/phones');
        displayPhones(phones);
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function addPhone(number, label) {
    try {
        await apiCall('/data/phones', {
            method: 'POST',
            body: JSON.stringify({ number, label })
        });
        showMessage('Phone added successfully!');
        loadPhones();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function updatePhone(id, number, label) {
    try {
        await apiCall(`/data/phones/${id}`, {
            method: 'PUT',
            body: JSON.stringify({ number, label })
        });
        showMessage('Phone updated successfully!');
        loadPhones();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function deletePhone(id) {
    if (!confirm('Are you sure you want to delete this phone?')) return;

    try {
        await apiCall(`/data/phones/${id}`, {
            method: 'DELETE'
        });
        showMessage('Phone deleted successfully!');
        loadPhones();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

function displayPhones(phones) {
    const container = document.getElementById('phonesList');
    container.innerHTML = '';

    phones.forEach(phone => {
        const item = document.createElement('div');
        item.className = 'item';
        item.innerHTML = `
            <div class="item-info">
                <h4>${phone.label || 'Phone'}</h4>
                <p>${phone.number}</p>
            </div>
            <div class="item-actions">
                <button class="btn btn-secondary" onclick="editPhone('${phone._id}', '${phone.number}', '${phone.label}')">Edit</button>
                <button class="btn btn-danger" onclick="deletePhone('${phone._id}')">Delete</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function editPhone(id, currentNumber, currentLabel) {
    const newNumber = prompt('Enter new phone number:', currentNumber);
    if (newNumber === null) return;

    const newLabel = prompt('Enter new label:', currentLabel || '');
    if (newLabel === null) return;

    updatePhone(id, newNumber, newLabel);
}

// Email functions
async function loadEmails() {
    try {
        const emails = await apiCall('/data/emails');
        displayEmails(emails);
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function addEmail(address, label) {
    try {
        await apiCall('/data/emails', {
            method: 'POST',
            body: JSON.stringify({ address, label })
        });
        showMessage('Email added successfully!');
        loadEmails();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function updateEmail(id, address, label) {
    try {
        await apiCall(`/data/emails/${id}`, {
            method: 'PUT',
            body: JSON.stringify({ address, label })
        });
        showMessage('Email updated successfully!');
        loadEmails();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function deleteEmail(id) {
    if (!confirm('Are you sure you want to delete this email?')) return;

    try {
        await apiCall(`/data/emails/${id}`, {
            method: 'DELETE'
        });
        showMessage('Email deleted successfully!');
        loadEmails();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

function displayEmails(emails) {
    const container = document.getElementById('emailsList');
    container.innerHTML = '';

    emails.forEach(email => {
        const item = document.createElement('div');
        item.className = 'item';
        item.innerHTML = `
            <div class="item-info">
                <h4>${email.label || 'Email'}</h4>
                <p>${email.address}</p>
            </div>
            <div class="item-actions">
                <button class="btn btn-secondary" onclick="editEmail('${email._id}', '${email.address}', '${email.label}')">Edit</button>
                <button class="btn btn-danger" onclick="deleteEmail('${email._id}')">Delete</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function editEmail(id, currentAddress, currentLabel) {
    const newAddress = prompt('Enter new email address:', currentAddress);
    if (newAddress === null) return;

    const newLabel = prompt('Enter new label:', currentLabel || '');
    if (newLabel === null) return;

    updateEmail(id, newAddress, newLabel);
}

// Personal Info functions
async function loadPersonalInfo() {
    try {
        const info = await apiCall('/data/personal-info');
        displayPersonalInfo(info);
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function addPersonalInfo(key, value) {
    try {
        await apiCall('/data/personal-info', {
            method: 'POST',
            body: JSON.stringify({ key, value })
        });
        showMessage('Personal info added successfully!');
        loadPersonalInfo();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function updatePersonalInfo(id, key, value) {
    try {
        await apiCall(`/data/personal-info/${id}`, {
            method: 'PUT',
            body: JSON.stringify({ key, value })
        });
        showMessage('Personal info updated successfully!');
        loadPersonalInfo();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function deletePersonalInfo(id) {
    if (!confirm('Are you sure you want to delete this personal info?')) return;

    try {
        await apiCall(`/data/personal-info/${id}`, {
            method: 'DELETE'
        });
        showMessage('Personal info deleted successfully!');
        loadPersonalInfo();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

function displayPersonalInfo(info) {
    const container = document.getElementById('personalInfoList');
    container.innerHTML = '';

    info.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'item';
        itemDiv.innerHTML = `
            <div class="item-info">
                <h4>${item.key}</h4>
                <p>${item.value}</p>
            </div>
            <div class="item-actions">
                <button class="btn btn-secondary" onclick="editPersonalInfo('${item._id}', '${item.key}', '${item.value}')">Edit</button>
                <button class="btn btn-danger" onclick="deletePersonalInfo('${item._id}')">Delete</button>
            </div>
        `;
        container.appendChild(itemDiv);
    });
}

function editPersonalInfo(id, currentKey, currentValue) {
    const newKey = prompt('Enter new key:', currentKey);
    if (newKey === null) return;

    const newValue = prompt('Enter new value:', currentValue);
    if (newValue === null) return;

    updatePersonalInfo(id, newKey, newValue);
}

// File functions
async function loadFiles() {
    try {
        const files = await apiCall('/upload/files');
        displayFiles(files);
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function uploadFile(file, type) {
    const formData = new FormData();
    formData.append(type, file);

    try {
        const data = await apiCall(`/upload/${type}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${getToken()}`
            },
            body: formData
        });
        showMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} uploaded successfully!`);
        loadFiles();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

async function deleteFile(id) {
    if (!confirm('Are you sure you want to delete this file?')) return;

    try {
        await apiCall(`/upload/files/${id}`, {
            method: 'DELETE'
        });
        showMessage('File deleted successfully!');
        loadFiles();
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

function displayFiles(files) {
    const photosContainer = document.getElementById('photosList');
    const documentsContainer = document.getElementById('documentsList');

    photosContainer.innerHTML = '';
    documentsContainer.innerHTML = '';

    files.forEach(file => {
        const item = document.createElement('div');
        item.className = 'file-item';
        item.innerHTML = `
            <div class="item-info">
                <h4>${file.originalname}</h4>
                <p>Size: ${(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <div class="item-actions">
                <a href="http://localhost:5000/uploads/${file.filename}" target="_blank" class="btn btn-secondary">View</a>
                <button class="btn btn-danger" onclick="deleteFile('${file._id}')">Delete</button>
            </div>
        `;

        if (file.type === 'photo') {
            photosContainer.appendChild(item);
        } else if (file.type === 'document') {
            documentsContainer.appendChild(item);
        }
    });
}

// Tab switching
function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab
    document.getElementById(tabName + '-tab').classList.add('active');
    event.target.classList.add('active');

    // Load data for the tab
    switch(tabName) {
        case 'phones':
            loadPhones();
            break;
        case 'emails':
            loadEmails();
            break;
        case 'personal-info':
            loadPersonalInfo();
            break;
        case 'photos':
        case 'documents':
            loadFiles();
            break;
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (password !== confirmPassword) {
                showMessage('Passwords do not match', 'error');
                return;
            }

            signup(email, password);
        });
    }

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            login(email, password);
        });
    }

    // Dashboard
    if (window.location.pathname.includes('dashboard.html')) {
        if (!isLoggedIn()) {
            redirectToLogin();
            return;
        }

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', logout);
        }

        // Tab buttons
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                switchTab(this.dataset.tab);
            });
        });

        // Phone form
        const phoneForm = document.getElementById('phoneForm');
        if (phoneForm) {
            phoneForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const number = document.getElementById('phoneNumber').value;
                const label = document.getElementById('phoneLabel').value;
                addPhone(number, label);
                this.reset();
            });
        }

        // Email form
        const emailForm = document.getElementById('emailForm');
        if (emailForm) {
            emailForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const address = document.getElementById('emailAddress').value;
                const label = document.getElementById('emailLabel').value;
                addEmail(address, label);
                this.reset();
            });
        }

        // Personal info form
        const personalInfoForm = document.getElementById('personalInfoForm');
        if (personalInfoForm) {
            personalInfoForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const key = document.getElementById('infoKey').value;
                const value = document.getElementById('infoValue').value;
                addPersonalInfo(key, value);
                this.reset();
            });
        }

        // Photo upload form
        const photoForm = document.getElementById('photoForm');
        if (photoForm) {
            photoForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const file = document.getElementById('photoFile').files[0];
                if (file) {
                    uploadFile(file, 'photo');
                    this.reset();
                }
            });
        }

        // Document upload form
        const documentForm = document.getElementById('documentForm');
        if (documentForm) {
            documentForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const file = document.getElementById('documentFile').files[0];
                if (file) {
                    uploadFile(file, 'document');
                    this.reset();
                }
            });
        }

        // Load initial data (phones tab)
        loadPhones();
    }
});
