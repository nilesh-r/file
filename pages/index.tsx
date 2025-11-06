import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import PatientProfile from '../components/PatientProfile';
import DiagnosisHistory from '../components/DiagnosisHistory';
import DiagnosticList from '../components/DiagnosticList';
import LabResults from '../components/LabResults';
import { loadPatientData, getDefaultData, Patient, VitalSigns, Diagnosis, LabResult, BloodPressureData } from '../lib/api';

export default function Home() {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [vitalSigns, setVitalSigns] = useState<VitalSigns | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[] | null>(null);
  const [labResults, setLabResults] = useState<LabResult[] | null>(null);
  const [bloodPressure, setBloodPressure] = useState<BloodPressureData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load default data first to show UI immediately
    const defaultData = getDefaultData();
    setPatient(defaultData.patient);
    setVitalSigns(defaultData.vitalSigns);
    setDiagnoses(defaultData.diagnoses);
    setLabResults(defaultData.labResults);
    setBloodPressure(defaultData.bloodPressure);
    setLoading(false);

    // Then try to load data from API
    loadPatientData()
      .then((apiData) => {
        console.log('API Data received:', apiData);
        if (apiData.patient) {
          console.log('Setting patient data:', apiData.patient);
          setPatient(apiData.patient);
        }
        if (apiData.vitalSigns) {
          console.log('Setting vital signs:', apiData.vitalSigns);
          setVitalSigns(apiData.vitalSigns);
        }
        if (apiData.diagnoses) {
          console.log('Setting diagnoses:', apiData.diagnoses);
          setDiagnoses(apiData.diagnoses);
        }
        if (apiData.labResults) {
          console.log('Setting lab results:', apiData.labResults);
          setLabResults(apiData.labResults);
        }
        if (apiData.bloodPressure) {
          console.log('Setting blood pressure data:', apiData.bloodPressure);
          setBloodPressure(apiData.bloodPressure);
        } else {
          console.warn('No blood pressure data received from API');
        }
      })
      .catch((error) => {
        console.error('Error loading patient data from API:', error);
        // Default data is already loaded, so UI will still be visible
      });
  }, []);

  return (
    <>
      <Head>
        <title>Tech.Care - Patient Management</title>
        <meta name="description" content="Tech.Care Patient Management System" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div>
        <Header />
        <div className="container">
          <Sidebar />
          <main className="main-content">
            <PatientProfile patient={patient} />
            <DiagnosisHistory 
              bloodPressureData={bloodPressure} 
              vitalSigns={vitalSigns} 
            />
            <DiagnosticList diagnoses={diagnoses} />
            <LabResults labResults={labResults} />
          </main>
        </div>
      </div>
    </>
  );
}

