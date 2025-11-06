// API Base URL - Update this based on the actual API endpoint from the Postman documentation
// Documentation: https://documenter.getpostman.com/view/11861104/2sA35G42ve
// Replace with the actual base URL from the API documentation
const API_BASE_URL = 'https://api.coalitiontechnologies.com'; // TODO: Update with actual API URL from documentation

// Chart instance
let bloodPressureChart = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', async () => {
    // Load default data first to show UI immediately
    loadDefaultData();
    
    // Then try to load data from API
    try {
        await loadPatientData();
    } catch (error) {
        console.error('Error loading patient data from API:', error);
        // Default data is already loaded, so UI will still be visible
    }
});

// Load patient data from API
async function loadPatientData() {
    try {
        // First, search for Jessica Taylor
        const searchResponse = await fetch(`${API_BASE_URL}/patients?name=Jessica Taylor`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!searchResponse.ok) {
            throw new Error('Failed to search for patient');
        }

        const searchData = await searchResponse.json();
        
        // Find Jessica Taylor in the results
        let patient = null;
        if (Array.isArray(searchData)) {
            patient = searchData.find(p => 
                p.firstName === 'Jessica' && p.lastName === 'Taylor'
            );
        } else if (searchData.patients) {
            patient = searchData.patients.find(p => 
                p.firstName === 'Jessica' && p.lastName === 'Taylor'
            );
        } else if (searchData.firstName === 'Jessica' && searchData.lastName === 'Taylor') {
            patient = searchData;
        }

        if (!patient) {
            throw new Error('Jessica Taylor not found');
        }

        const patientId = patient.id || patient.patientId;

        // Fetch detailed patient information
        const [patientDetails, vitalSigns, diagnoses, labResults, bloodPressureData] = await Promise.all([
            fetchPatientDetails(patientId),
            fetchVitalSigns(patientId),
            fetchDiagnoses(patientId),
            fetchLabResults(patientId),
            fetchBloodPressureData(patientId)
        ]);

        // Populate UI with data
        populatePatientProfile(patientDetails || patient);
        populateVitalSigns(vitalSigns);
        populateDiagnoses(diagnoses);
        populateLabResults(labResults);
        populateBloodPressureChart(bloodPressureData);

    } catch (error) {
        console.error('Error in loadPatientData:', error);
        // Try alternative API structure or use default data
        loadDefaultData();
    }
}

// Fetch patient details
async function fetchPatientDetails(patientId) {
    try {
        const response = await fetch(`${API_BASE_URL}/patients/${patientId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Error fetching patient details:', error);
    }
    return null;
}

// Fetch vital signs
async function fetchVitalSigns(patientId) {
    try {
        const response = await fetch(`${API_BASE_URL}/patients/${patientId}/vital-signs`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Error fetching vital signs:', error);
    }
    return null;
}

// Fetch diagnoses
async function fetchDiagnoses(patientId) {
    try {
        const response = await fetch(`${API_BASE_URL}/patients/${patientId}/diagnoses`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Error fetching diagnoses:', error);
    }
    return null;
}

// Fetch lab results
async function fetchLabResults(patientId) {
    try {
        const response = await fetch(`${API_BASE_URL}/patients/${patientId}/lab-results`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Error fetching lab results:', error);
    }
    return null;
}

// Fetch blood pressure data
async function fetchBloodPressureData(patientId) {
    try {
        const response = await fetch(`${API_BASE_URL}/patients/${patientId}/blood-pressure`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Error fetching blood pressure data:', error);
    }
    return null;
}

// Populate patient profile
function populatePatientProfile(patient) {
    if (!patient) return;

    // Update patient name
    const nameElement = document.getElementById('patient-name');
    if (nameElement && (patient.firstName || patient.name)) {
        nameElement.textContent = patient.name || `${patient.firstName} ${patient.lastName}`;
    }

    // Update profile image
    const imgElement = document.getElementById('patient-profile-img');
    if (imgElement && patient.profileImage) {
        imgElement.src = patient.profileImage;
    }

    // Update date of birth
    const dobElement = document.getElementById('date-of-birth');
    if (dobElement && patient.dateOfBirth) {
        const dob = new Date(patient.dateOfBirth);
        dobElement.textContent = dob.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }

    // Update gender
    const genderElement = document.getElementById('gender');
    if (genderElement && patient.gender) {
        genderElement.textContent = patient.gender;
    }

    // Update contact info
    const contactElement = document.getElementById('contact-info');
    if (contactElement && patient.phone) {
        contactElement.textContent = patient.phone;
    }

    // Update emergency contact
    const emergencyElement = document.getElementById('emergency-contact');
    if (emergencyElement && patient.emergencyContact) {
        emergencyElement.textContent = patient.emergencyContact.phone || patient.emergencyContact;
    }

    // Update insurance provider
    const insuranceElement = document.getElementById('insurance-provider');
    if (insuranceElement && patient.insuranceProvider) {
        insuranceElement.textContent = patient.insuranceProvider;
    }
}

// Populate vital signs
function populateVitalSigns(vitalSigns) {
    if (!vitalSigns) return;

    // Respiratory Rate
    const respiratoryElement = document.getElementById('respiratory-rate');
    const respiratoryStatusElement = document.getElementById('respiratory-status');
    if (respiratoryElement && vitalSigns.respiratoryRate) {
        respiratoryElement.textContent = `${vitalSigns.respiratoryRate} bpm`;
        if (respiratoryStatusElement) {
            respiratoryStatusElement.textContent = vitalSigns.respiratoryRateStatus || 'Normal';
        }
    }

    // Temperature
    const temperatureElement = document.getElementById('temperature');
    const temperatureStatusElement = document.getElementById('temperature-status');
    if (temperatureElement && vitalSigns.temperature) {
        temperatureElement.textContent = `${vitalSigns.temperature}°F`;
        if (temperatureStatusElement) {
            temperatureStatusElement.textContent = vitalSigns.temperatureStatus || 'Normal';
        }
    }

    // Heart Rate
    const heartRateElement = document.getElementById('heart-rate');
    const heartRateStatusElement = document.getElementById('heart-rate-status');
    if (heartRateElement && vitalSigns.heartRate) {
        heartRateElement.textContent = `${vitalSigns.heartRate} bpm`;
        if (heartRateStatusElement) {
            heartRateStatusElement.textContent = vitalSigns.heartRateStatus || 'Normal';
        }
    }
}

// Populate diagnoses
function populateDiagnoses(diagnoses) {
    const tableBody = document.getElementById('diagnostic-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    if (!diagnoses || (Array.isArray(diagnoses) && diagnoses.length === 0)) {
        return;
    }

    const diagnosesList = Array.isArray(diagnoses) ? diagnoses : diagnoses.diagnoses || [];

    diagnosesList.forEach(diagnosis => {
        const row = document.createElement('tr');
        
        const problemCell = document.createElement('td');
        problemCell.textContent = diagnosis.name || diagnosis.problem || diagnosis.diagnosis;
        
        const descriptionCell = document.createElement('td');
        descriptionCell.textContent = diagnosis.description || '';
        
        const statusCell = document.createElement('td');
        const statusBadge = document.createElement('span');
        const status = (diagnosis.status || '').toLowerCase();
        statusBadge.className = 'status-badge';
        
        if (status.includes('observation') || status.includes('under')) {
            statusBadge.className += ' under-observation';
            statusBadge.textContent = 'Under Observation';
        } else if (status.includes('cured') || status.includes('resolved')) {
            statusBadge.className += ' cured';
            statusBadge.textContent = 'Cured';
        } else if (status.includes('inactive')) {
            statusBadge.className += ' inactive';
            statusBadge.textContent = 'Inactive';
        } else {
            statusBadge.textContent = diagnosis.status || 'Active';
        }
        
        statusCell.appendChild(statusBadge);
        
        row.appendChild(problemCell);
        row.appendChild(descriptionCell);
        row.appendChild(statusCell);
        
        tableBody.appendChild(row);
    });
}

// Populate lab results
function populateLabResults(labResults) {
    const labResultsList = document.getElementById('lab-results-list');
    if (!labResultsList) return;

    labResultsList.innerHTML = '';

    if (!labResults || (Array.isArray(labResults) && labResults.length === 0)) {
        return;
    }

    const results = Array.isArray(labResults) ? labResults : labResults.results || [];

    results.forEach(result => {
        const item = document.createElement('div');
        item.className = 'lab-result-item';
        
        const name = document.createElement('span');
        name.className = 'lab-result-name';
        name.textContent = result.name || result.testName || result.type;
        
        const downloadBtn = document.createElement('button');
        downloadBtn.className = 'lab-result-download';
        downloadBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 13V3M10 13L6 9M10 13L14 9M3 16H17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
        
        item.appendChild(name);
        item.appendChild(downloadBtn);
        labResultsList.appendChild(item);
    });
}

// Populate blood pressure chart
function populateBloodPressureChart(bloodPressureData) {
    const ctx = document.getElementById('bloodPressureChart');
    if (!ctx) return;

    // Default data structure
    let labels = [];
    let systolicData = [];
    let diastolicData = [];
    let currentSystolic = 160;
    let currentDiastolic = 78;

    // Process API data if available
    if (bloodPressureData) {
        const data = Array.isArray(bloodPressureData) ? bloodPressureData : bloodPressureData.readings || [];
        
        if (data.length > 0) {
            // Sort by date
            data.sort((a, b) => new Date(a.date || a.timestamp) - new Date(b.date || b.timestamp));
            
            // Get last 6 months
            const sixMonthsAgo = new Date();
            sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
            
            const recentData = data.filter(item => {
                const itemDate = new Date(item.date || item.timestamp);
                return itemDate >= sixMonthsAgo;
            });

            labels = recentData.map(item => {
                const date = new Date(item.date || item.timestamp);
                return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            });

            systolicData = recentData.map(item => item.systolic || item.systolicBP);
            diastolicData = recentData.map(item => item.diastolic || item.diastolicBP);

            if (systolicData.length > 0) {
                currentSystolic = systolicData[systolicData.length - 1];
            }
            if (diastolicData.length > 0) {
                currentDiastolic = diastolicData[diastolicData.length - 1];
            }
        }
    }

    // If no data, use default sample data
    if (labels.length === 0) {
        const months = ['Oct, 2023', 'Nov, 2023', 'Dec, 2023', 'Jan, 2024', 'Feb, 2024', 'Mar, 2024'];
        labels = months;
        systolicData = [150, 155, 158, 160, 162, 160];
        diastolicData = [80, 78, 79, 78, 77, 78];
    }

    // Update legend values
    document.getElementById('systolic-value').textContent = currentSystolic;
    document.getElementById('diastolic-value').textContent = currentDiastolic;

    // Determine status
    const systolicStatus = currentSystolic > 140 ? 'Higher than Average' : currentSystolic < 90 ? 'Lower than Average' : 'Normal';
    const diastolicStatus = currentDiastolic > 90 ? 'Higher than Average' : currentDiastolic < 60 ? 'Lower than Average' : 'Normal';

    document.getElementById('systolic-status').textContent = systolicStatus;
    document.getElementById('diastolic-status').textContent = diastolicStatus;

    // Destroy existing chart if it exists
    if (bloodPressureChart) {
        bloodPressureChart.destroy();
    }

    // Create new chart
    bloodPressureChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Systolic',
                    data: systolicData,
                    borderColor: '#EC4899',
                    backgroundColor: 'rgba(236, 72, 153, 0.1)',
                    tension: 0.4,
                    fill: false,
                },
                {
                    label: 'Diastolic',
                    data: diastolicData,
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: false,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 60,
                    max: 180,
                    ticks: {
                        stepSize: 20
                    },
                    grid: {
                        color: '#E5E7EB'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });

    // Handle period change
    const periodSelect = document.getElementById('chart-period');
    if (periodSelect) {
        periodSelect.addEventListener('change', (e) => {
            const months = parseInt(e.target.value);
            updateChartPeriod(months, bloodPressureData);
        });
    }
}

// Update chart period
function updateChartPeriod(months, bloodPressureData) {
    if (!bloodPressureData) return;

    const data = Array.isArray(bloodPressureData) ? bloodPressureData : bloodPressureData.readings || [];
    
    if (data.length === 0) return;

    const cutoffDate = new Date();
    cutoffDate.setMonth(cutoffDate.getMonth() - months);

    const filteredData = data.filter(item => {
        const itemDate = new Date(item.date || item.timestamp);
        return itemDate >= cutoffDate;
    });

    const labels = filteredData.map(item => {
        const date = new Date(item.date || item.timestamp);
        return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    });

    const systolicData = filteredData.map(item => item.systolic || item.systolicBP);
    const diastolicData = filteredData.map(item => item.diastolic || item.diastolicBP);

    if (bloodPressureChart) {
        bloodPressureChart.data.labels = labels;
        bloodPressureChart.data.datasets[0].data = systolicData;
        bloodPressureChart.data.datasets[1].data = diastolicData;
        bloodPressureChart.update();
    }
}

// Load default data (fallback)
function loadDefaultData() {
    // Default patient data
    const defaultPatient = {
        firstName: 'Jessica',
        lastName: 'Taylor',
        name: 'Jessica Taylor',
        dateOfBirth: '1996-08-23',
        gender: 'Female',
        phone: '(415) 555-1234',
        emergencyContact: { phone: '(415) 555-5678' },
        insuranceProvider: 'Sunrise Health Assurance'
    };

    const defaultVitalSigns = {
        respiratoryRate: 20,
        respiratoryRateStatus: 'Normal',
        temperature: 98.6,
        temperatureStatus: 'Normal',
        heartRate: 78,
        heartRateStatus: 'Lower than Average'
    };

    const defaultDiagnoses = [
        {
            name: 'Hypertension',
            description: 'Chronic high blood pressure',
            status: 'Under Observation'
        },
        {
            name: 'Type 2 Diabetes',
            description: 'Insulin resistance and elevated blood sugar',
            status: 'Cured'
        },
        {
            name: 'Asthma',
            description: 'Recurrent episodes of bronchial constriction',
            status: 'Inactive'
        }
    ];

    const defaultLabResults = [
        { name: 'Blood Tests' },
        { name: 'CT Scans' },
        { name: 'Radiology Reports' },
        { name: 'X-Rays' },
        { name: 'Urine Test' }
    ];

    const defaultBloodPressure = {
        readings: [
            { date: '2023-10-01', systolic: 150, diastolic: 80 },
            { date: '2023-11-01', systolic: 155, diastolic: 78 },
            { date: '2023-12-01', systolic: 158, diastolic: 79 },
            { date: '2024-01-01', systolic: 160, diastolic: 78 },
            { date: '2024-02-01', systolic: 162, diastolic: 77 },
            { date: '2024-03-01', systolic: 160, diastolic: 78 }
        ]
    };

    populatePatientProfile(defaultPatient);
    populateVitalSigns(defaultVitalSigns);
    populateDiagnoses(defaultDiagnoses);
    populateLabResults(defaultLabResults);
    populateBloodPressureChart(defaultBloodPressure);
}

