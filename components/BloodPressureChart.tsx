import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { BloodPressureData, BloodPressureReading } from '../lib/api';

// Dynamically import Chart.js components to avoid SSR issues
const Line = dynamic(() => import('react-chartjs-2').then((mod) => mod.Line), {
  ssr: false,
  loading: () => (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100%', 
      color: '#6B7280' 
    }}>
      Loading chart...
    </div>
  )
});

// Initialize Chart.js on client side
let chartInitialized = false;

const initializeChart = async () => {
  if (typeof window !== 'undefined' && !chartInitialized) {
    const ChartJS = await import('chart.js');
    ChartJS.Chart.register(
      ChartJS.CategoryScale,
      ChartJS.LinearScale,
      ChartJS.PointElement,
      ChartJS.LineElement,
      ChartJS.Title,
      ChartJS.Tooltip,
      ChartJS.Legend,
      ChartJS.Filler
    );
    chartInitialized = true;
  }
};

interface BloodPressureChartProps {
  bloodPressureData: BloodPressureData | null;
}

const BloodPressureChart: React.FC<BloodPressureChartProps> = ({ bloodPressureData }) => {
  const [period, setPeriod] = useState(6);
  const [currentSystolic, setCurrentSystolic] = useState(160);
  const [currentDiastolic, setCurrentDiastolic] = useState(78);
  const [systolicStatus, setSystolicStatus] = useState('Higher than Average');
  const [diastolicStatus, setDiastolicStatus] = useState('Lower than Average');
  const [mounted, setMounted] = useState(false);
  const [chartData, setChartData] = useState<{
    labels: string[];
    systolicData: number[];
    diastolicData: number[];
  }>({
    labels: [],
    systolicData: [],
    diastolicData: []
  });

  useEffect(() => {
    setMounted(true);
    initializeChart();
  }, []);

  useEffect(() => {
    if (!mounted) return;

    console.log('BloodPressureChart: Processing data', bloodPressureData);

    const processData = (data: BloodPressureData | null, months: number) => {
      let labels: string[] = [];
      let systolicData: number[] = [];
      let diastolicData: number[] = [];
      let latestSystolic = 160;
      let latestDiastolic = 78;

      console.log('Processing blood pressure data:', data);

      // Check if we have valid readings from API
      let hasValidReadings = data && data.readings && Array.isArray(data.readings) && data.readings.length > 0;
      
      if (hasValidReadings && data && data.readings) {
        console.log('Found readings:', data.readings.length);
        const readings = [...data.readings];
        readings.sort((a, b) => {
          const dateA = new Date(a.date || a.timestamp || 0);
          const dateB = new Date(b.date || b.timestamp || 0);
          return dateA.getTime() - dateB.getTime();
        });

        const cutoffDate = new Date();
        cutoffDate.setMonth(cutoffDate.getMonth() - months);

        const filteredReadings = readings.filter((item: BloodPressureReading) => {
          const itemDate = new Date(item.date || item.timestamp || 0);
          return itemDate >= cutoffDate;
        });

        if (filteredReadings.length > 0) {
          labels = filteredReadings.map((item: BloodPressureReading) => {
            const date = new Date(item.date || item.timestamp || 0);
            return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
          });

          systolicData = filteredReadings.map((item: BloodPressureReading) => {
            const value = item.systolic || item.systolicBP || item.systolicPressure || 0;
            return typeof value === 'number' ? value : parseFloat(String(value)) || 0;
          });
          diastolicData = filteredReadings.map((item: BloodPressureReading) => {
            const value = item.diastolic || item.diastolicBP || item.diastolicPressure || 0;
            return typeof value === 'number' ? value : parseFloat(String(value)) || 0;
          });
          
          console.log('Processed systolic data:', systolicData);
          console.log('Processed diastolic data:', diastolicData);

          if (systolicData.length > 0) {
            latestSystolic = systolicData[systolicData.length - 1];
          }
          if (diastolicData.length > 0) {
            latestDiastolic = diastolicData[diastolicData.length - 1];
          }
        } else {
          console.warn('Filtered readings is empty, using default data');
          // Fall through to default data
          hasValidReadings = false;
        }
      }
      
      // Use default data if no valid API data
      if (!hasValidReadings || labels.length === 0) {
        console.warn('No readings found in blood pressure data, using default data');
        // Generate default data based on months
        const today = new Date();
        const monthsList: string[] = [];
        const defaultSystolic: number[] = [];
        const defaultDiastolic: number[] = [];
        
        // Default values that show a trend
        const defaultSystolicValues = [150, 155, 158, 160, 162, 160, 158, 156, 154, 152, 150, 148];
        const defaultDiastolicValues = [80, 78, 79, 78, 77, 78, 79, 80, 79, 78, 77, 76];
        
        for (let i = months - 1; i >= 0; i--) {
          const date = new Date(today);
          date.setMonth(date.getMonth() - i);
          monthsList.push(date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }));
          // Use default values with cycling if needed
          const index = i % defaultSystolicValues.length;
          defaultSystolic.push(defaultSystolicValues[index] || 160);
          defaultDiastolic.push(defaultDiastolicValues[index] || 78);
        }
        
        labels = monthsList;
        systolicData = defaultSystolic;
        diastolicData = defaultDiastolic;
        latestSystolic = systolicData[systolicData.length - 1];
        latestDiastolic = diastolicData[diastolicData.length - 1];
      }
      
      console.log('Final chart data:', { labels, systolicData, diastolicData });

      // Update state
      setCurrentSystolic(latestSystolic);
      setCurrentDiastolic(latestDiastolic);

      // Update status
      const sysStatus = latestSystolic > 140 ? 'Higher than Average' : 
                       latestSystolic < 90 ? 'Lower than Average' : 'Normal';
      const diaStatus = latestDiastolic > 90 ? 'Higher than Average' : 
                       latestDiastolic < 60 ? 'Lower than Average' : 'Normal';
      
      setSystolicStatus(sysStatus);
      setDiastolicStatus(diaStatus);

      setChartData({ labels, systolicData, diastolicData });
    };

    processData(bloodPressureData, period);
  }, [bloodPressureData, period, mounted]);

  const { labels, systolicData, diastolicData } = chartData;

  const chartJsData = {
    labels,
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
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        mode: 'index' as const,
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
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false
    }
  };

  if (!mounted) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <h3 className="chart-title">Blood Pressure</h3>
          <select className="chart-period" disabled>
            <option value="6">Last 6 months</option>
          </select>
        </div>
        <div style={{ 
          height: '300px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          color: '#6B7280' 
        }}>
          Loading chart...
        </div>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">Blood Pressure</h3>
        <select 
          className="chart-period" 
          value={period} 
          onChange={(e) => setPeriod(Number(e.target.value))}
        >
          <option value="6">Last 6 months</option>
          <option value="12">Last 12 months</option>
        </select>
      </div>
      <div style={{ height: '300px', position: 'relative' }}>
        {chartData.labels.length > 0 ? (
          <Line data={chartJsData} options={chartOptions} />
        ) : (
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: '100%', 
            color: '#6B7280' 
          }}>
            No data available
          </div>
        )}
      </div>
      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-dot systolic"></span>
          <span className="legend-label">Systolic: <strong>{currentSystolic}</strong></span>
          <span className="legend-status">{systolicStatus}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 4V12M8 4L5 7M8 4L11 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="legend-item">
          <span className="legend-dot diastolic"></span>
          <span className="legend-label">Diastolic: <strong>{currentDiastolic}</strong></span>
          <span className="legend-status">{diastolicStatus}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 12V4M8 12L5 9M8 12L11 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default BloodPressureChart;
