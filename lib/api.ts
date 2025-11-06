// API Base URL - Update this based on the actual API endpoint from the Postman documentation
// Documentation: https://documenter.getpostman.com/view/11861104/2sA35G42ve
// 
// IMPORTANT: Check the Postman documentation and update the base URL below.
// Common patterns:
// - https://api.coalitiontechnologies.com
// - https://api.coalitiontechnologies.com/api/v1
// - https://patient-api.coalitiontechnologies.com
//
// Also check if the API requires authentication headers (API keys, tokens, etc.)
const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || 'https://fedskillstest.coalitiontechnologies.workers.dev').replace(/\/$/, '');

// API Configuration
// Update these based on the actual API requirements from the Postman documentation
const API_CONFIG = {
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    // Add authentication headers if required by the API
    // 'Authorization': 'Bearer YOUR_API_TOKEN',
    // 'X-API-Key': 'YOUR_API_KEY',
  }
};

export interface Patient {
  id?: string;
  patientId?: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  dateOfBirth?: string;
  gender?: string;
  phone?: string;
  emergencyContact?: {
    phone?: string;
  } | string;
  insuranceProvider?: string;
  profileImage?: string;
}

export interface VitalSigns {
  respiratoryRate?: number;
  respiratoryRateStatus?: string;
  temperature?: number;
  temperatureStatus?: string;
  heartRate?: number;
  heartRateStatus?: string;
}

export interface Diagnosis {
  name?: string;
  problem?: string;
  diagnosis?: string;
  description?: string;
  status?: string;
}

export interface LabResult {
  name?: string;
  testName?: string;
  type?: string;
}

export interface BloodPressureReading {
  date?: string;
  timestamp?: string;
  systolic?: number;
  systolicBP?: number;
  systolicPressure?: number;
  diastolic?: number;
  diastolicBP?: number;
  diastolicPressure?: number;
}

export interface BloodPressureData {
  readings?: BloodPressureReading[];
}

// Search for patient
// Common endpoint patterns to try:
// - GET /patients?name=Jessica Taylor
// - GET /patients/search?q=Jessica Taylor
// - GET /api/patients?search=Jessica Taylor
export async function searchPatient(name: string): Promise<Patient | null> {
  try {
    // Try multiple endpoint patterns based on common API structures
    const endpoints = [
      `${API_BASE_URL}/patients?name=${encodeURIComponent(name)}`,
      `${API_BASE_URL}/patients/search?q=${encodeURIComponent(name)}`,
      `${API_BASE_URL}/api/patients?search=${encodeURIComponent(name)}`,
      `${API_BASE_URL}/patient?name=${encodeURIComponent(name)}`
    ];

    let lastError: Error | null = null;

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: API_CONFIG.headers
        });

        if (!response.ok) {
          continue; // Try next endpoint
        }

        const data = await response.json();
        
        // Handle different response formats
        let patient: Patient | null = null;
        
        // Case 1: Direct array response
        if (Array.isArray(data)) {
          patient = data.find((p: Patient) => 
            (p.firstName === 'Jessica' && p.lastName === 'Taylor') ||
            (p.name === 'Jessica Taylor') ||
            (p.name?.toLowerCase().includes('jessica') && p.name?.toLowerCase().includes('taylor'))
          ) || null;
        } 
        // Case 2: Wrapped in data/patients property
        else if (data.patients && Array.isArray(data.patients)) {
          patient = data.patients.find((p: Patient) => 
            (p.firstName === 'Jessica' && p.lastName === 'Taylor') ||
            (p.name === 'Jessica Taylor')
          ) || null;
        }
        // Case 3: Wrapped in data property
        else if (data.data) {
          const patients = Array.isArray(data.data) ? data.data : [data.data];
          patient = patients.find((p: Patient) => 
            (p.firstName === 'Jessica' && p.lastName === 'Taylor') ||
            (p.name === 'Jessica Taylor')
          ) || null;
        }
        // Case 4: Direct patient object
        else if (data.firstName === 'Jessica' && data.lastName === 'Taylor') {
          patient = data;
        }
        // Case 5: Single patient in result
        else if (data.id || data.patientId) {
          patient = data;
        }

        if (patient) {
          return patient;
        }
      } catch (err) {
        lastError = err as Error;
        continue; // Try next endpoint
      }
    }

    throw lastError || new Error('Patient not found in any endpoint');
  } catch (error) {
    console.error('Error searching for patient:', error);
    return null;
  }
}

// Fetch patient details
// Common endpoint patterns:
// - GET /patients/{patientId}
// - GET /api/patients/{patientId}
// - GET /patient/{patientId}
export async function fetchPatientDetails(patientId: string): Promise<Patient | null> {
  if (!patientId) return null;

  try {
    const endpoints = [
      `${API_BASE_URL}/patients/${patientId}`,
      `${API_BASE_URL}/api/patients/${patientId}`,
      `${API_BASE_URL}/patient/${patientId}`
    ];

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: API_CONFIG.headers
        });

        if (response.ok) {
          const data = await response.json();
          // Handle wrapped responses
          return data.data || data.patient || data;
        }
      } catch (err) {
        continue; // Try next endpoint
      }
    }
  } catch (error) {
    console.error('Error fetching patient details:', error);
  }
  return null;
}

// Fetch vital signs
// Common endpoint patterns:
// - GET /patients/{patientId}/vital-signs
// - GET /patients/{patientId}/vitals
// - GET /api/patients/{patientId}/vital-signs
export async function fetchVitalSigns(patientId: string): Promise<VitalSigns | null> {
  if (!patientId) return null;

  try {
    const endpoints = [
      `${API_BASE_URL}/patients/${patientId}/vital-signs`,
      `${API_BASE_URL}/patients/${patientId}/vitals`,
      `${API_BASE_URL}/api/patients/${patientId}/vital-signs`,
      `${API_BASE_URL}/patients/${patientId}/vitalSigns`
    ];

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: API_CONFIG.headers
        });

        if (response.ok) {
          const data = await response.json();
          return data.data || data.vitalSigns || data.vitals || data;
        }
      } catch (err) {
        continue;
      }
    }
  } catch (error) {
    console.error('Error fetching vital signs:', error);
  }
  return null;
}

// Fetch diagnoses
// Common endpoint patterns:
// - GET /patients/{patientId}/diagnoses
// - GET /patients/{patientId}/diagnosis
// - GET /api/patients/{patientId}/diagnoses
export async function fetchDiagnoses(patientId: string): Promise<Diagnosis[] | null> {
  if (!patientId) return null;

  try {
    const endpoints = [
      `${API_BASE_URL}/patients/${patientId}/diagnoses`,
      `${API_BASE_URL}/patients/${patientId}/diagnosis`,
      `${API_BASE_URL}/api/patients/${patientId}/diagnoses`
    ];

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: API_CONFIG.headers
        });

        if (response.ok) {
          const data = await response.json();
          // Handle different response formats
          if (Array.isArray(data)) return data;
          if (data.data && Array.isArray(data.data)) return data.data;
          if (data.diagnoses && Array.isArray(data.diagnoses)) return data.diagnoses;
          if (data.diagnosis && Array.isArray(data.diagnosis)) return data.diagnosis;
          return [];
        }
      } catch (err) {
        continue;
      }
    }
  } catch (error) {
    console.error('Error fetching diagnoses:', error);
  }
  return null;
}

// Fetch lab results
// Common endpoint patterns:
// - GET /patients/{patientId}/lab-results
// - GET /patients/{patientId}/labs
// - GET /api/patients/{patientId}/lab-results
export async function fetchLabResults(patientId: string): Promise<LabResult[] | null> {
  if (!patientId) return null;

  try {
    const endpoints = [
      `${API_BASE_URL}/patients/${patientId}/lab-results`,
      `${API_BASE_URL}/patients/${patientId}/labs`,
      `${API_BASE_URL}/api/patients/${patientId}/lab-results`,
      `${API_BASE_URL}/patients/${patientId}/labResults`
    ];

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: API_CONFIG.headers
        });

        if (response.ok) {
          const data = await response.json();
          // Handle different response formats
          if (Array.isArray(data)) return data;
          if (data.data && Array.isArray(data.data)) return data.data;
          if (data.results && Array.isArray(data.results)) return data.results;
          if (data.labResults && Array.isArray(data.labResults)) return data.labResults;
          if (data.labs && Array.isArray(data.labs)) return data.labs;
          return [];
        }
      } catch (err) {
        continue;
      }
    }
  } catch (error) {
    console.error('Error fetching lab results:', error);
  }
  return null;
}

// Fetch blood pressure data
// Common endpoint patterns:
// - GET /patients/{patientId}/blood-pressure
// - GET /patients/{patientId}/bloodpressure
// - GET /patients/{patientId}/vitals/blood-pressure
// - GET /api/patients/{patientId}/blood-pressure
export async function fetchBloodPressureData(patientId: string): Promise<BloodPressureData | null> {
  if (!patientId) {
    console.warn('fetchBloodPressureData: No patientId provided');
    return null;
  }

  try {
    const endpoints = [
      `${API_BASE_URL}/patients/${patientId}/blood-pressure`,
      `${API_BASE_URL}/patients/${patientId}/bloodpressure`,
      `${API_BASE_URL}/patients/${patientId}/vitals/blood-pressure`,
      `${API_BASE_URL}/api/patients/${patientId}/blood-pressure`,
      `${API_BASE_URL}/patients/${patientId}/bloodPressure`,
      `${API_BASE_URL}/blood-pressure/${patientId}`,
      `${API_BASE_URL}/api/blood-pressure/${patientId}`
    ];

    for (const endpoint of endpoints) {
      try {
        console.log(`Trying blood pressure endpoint: ${endpoint}`);
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: API_CONFIG.headers
        });

        console.log(`Response status: ${response.status} for ${endpoint}`);

        if (response.ok) {
          const data = await response.json();
          console.log('Blood pressure API response:', data);
          
          // Handle different response formats
          // If data is already in the correct format
          if (data.readings || (Array.isArray(data) && data.length > 0)) {
            const result = Array.isArray(data) ? { readings: data } : data;
            console.log('Processed blood pressure data:', result);
            return result;
          }
          // If wrapped in data property
          if (data.data) {
            const readings = Array.isArray(data.data) ? data.data : [data.data];
            const result = { readings };
            console.log('Processed blood pressure data (from data property):', result);
            return result;
          }
          // If wrapped in bloodPressure property
          if (data.bloodPressure) {
            console.log('Processed blood pressure data (from bloodPressure property):', data.bloodPressure);
            return data.bloodPressure;
          }
          // If readings are in a different property
          if (data.bloodPressureReadings) {
            const result = { readings: data.bloodPressureReadings };
            console.log('Processed blood pressure data (from bloodPressureReadings):', result);
            return result;
          }
          // Try to find any array in the response
          for (const key in data) {
            if (Array.isArray(data[key]) && data[key].length > 0) {
              const result = { readings: data[key] };
              console.log(`Processed blood pressure data (from ${key} property):`, result);
              return result;
            }
          }
          console.log('Returning raw data:', data);
          return data;
        } else {
          console.warn(`Endpoint ${endpoint} returned status ${response.status}`);
        }
      } catch (err) {
        console.error(`Error fetching from ${endpoint}:`, err);
        continue;
      }
    }
    console.warn('No blood pressure data found from any endpoint');
  } catch (error) {
    console.error('Error fetching blood pressure data:', error);
  }
  return null;
}

// Load all patient data
export async function loadPatientData(): Promise<{
  patient: Patient | null;
  vitalSigns: VitalSigns | null;
  diagnoses: Diagnosis[] | null;
  labResults: LabResult[] | null;
  bloodPressure: BloodPressureData | null;
}> {
  try {
    console.log('Loading patient data from API:', API_BASE_URL);
    const patient = await searchPatient('Jessica Taylor');
    
    if (!patient) {
      console.warn('Jessica Taylor not found, using default data');
      throw new Error('Jessica Taylor not found');
    }

    console.log('Found patient:', patient);
    const patientId = patient.id || patient.patientId || '';
    console.log('Patient ID:', patientId);

    const [patientDetails, vitalSigns, diagnoses, labResults, bloodPressure] = await Promise.all([
      fetchPatientDetails(patientId),
      fetchVitalSigns(patientId),
      fetchDiagnoses(patientId),
      fetchLabResults(patientId),
      fetchBloodPressureData(patientId)
    ]);

    console.log('Loaded data:', {
      patient: patientDetails || patient,
      vitalSigns,
      diagnoses,
      labResults,
      bloodPressure
    });

    return {
      patient: patientDetails || patient,
      vitalSigns,
      diagnoses,
      labResults,
      bloodPressure
    };
  } catch (error) {
    console.error('Error loading patient data:', error);
    return {
      patient: null,
      vitalSigns: null,
      diagnoses: null,
      labResults: null,
      bloodPressure: null
    };
  }
}

// Default data fallback
export function getDefaultData() {
  // Import avatar generator
  const generatePatientAvatar = (name: string, size: number = 256) => {
    const encodedName = encodeURIComponent(name);
    return `https://ui-avatars.com/api/?name=${encodedName}&background=EC4899&color=fff&size=${size}&bold=true&font-size=0.4&length=2`;
  };

  return {
    patient: {
      firstName: 'Jessica',
      lastName: 'Taylor',
      name: 'Jessica Taylor',
      dateOfBirth: '1996-08-23',
      gender: 'Female',
      phone: '(415) 555-1234',
      emergencyContact: { phone: '(415) 555-5678' },
      insuranceProvider: 'Sunrise Health Assurance',
      profileImage: '/jessica-taylor.png'
    } as Patient,
    vitalSigns: {
      respiratoryRate: 20,
      respiratoryRateStatus: 'Normal',
      temperature: 98.6,
      temperatureStatus: 'Normal',
      heartRate: 78,
      heartRateStatus: 'Lower than Average'
    } as VitalSigns,
    diagnoses: [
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
    ] as Diagnosis[],
    labResults: [
      { name: 'Blood Tests' },
      { name: 'CT Scans' },
      { name: 'Radiology Reports' },
      { name: 'X-Rays' },
      { name: 'Urine Test' }
    ] as LabResult[],
    bloodPressure: {
      readings: [
        { date: '2023-10-01', systolic: 150, diastolic: 80 },
        { date: '2023-11-01', systolic: 155, diastolic: 78 },
        { date: '2023-12-01', systolic: 158, diastolic: 79 },
        { date: '2024-01-01', systolic: 160, diastolic: 78 },
        { date: '2024-02-01', systolic: 162, diastolic: 77 },
        { date: '2024-03-01', systolic: 160, diastolic: 78 }
      ]
    } as BloodPressureData
  };
}

