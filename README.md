# Tech.Care Patient Management System

This is a Next.js application that displays patient information for Jessica Taylor, converted from an Adobe XD template.

## Tech Stack

- **Next.js 14** - React framework with static export capability
- **React 18** - UI library
- **TypeScript** - Type safety
- **Chart.js** - Blood pressure chart visualization
- **CSS** - Global styles matching the design

## Project Structure

```
├── components/          # React components
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── PatientProfile.tsx
│   ├── DiagnosisHistory.tsx
│   ├── BloodPressureChart.tsx
│   ├── VitalSigns.tsx
│   ├── DiagnosticList.tsx
│   └── LabResults.tsx
├── lib/                # API and utilities
│   └── api.ts          # API functions and types
├── pages/              # Next.js pages
│   ├── _app.tsx        # App wrapper
│   └── index.tsx       # Main page
├── styles/             # Global styles
│   └── globals.css
├── package.json
├── next.config.js      # Next.js configuration
└── tsconfig.json       # TypeScript configuration
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Update API Base URL**
   - Open `lib/api.ts`
   - Find the `API_BASE_URL` constant at the top of the file
   - Replace the placeholder URL with the actual API base URL from the Postman documentation
   - API Documentation: https://documenter.getpostman.com/view/11861104/2sA35G42ve

3. **Run Development Server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for Production**
   ```bash
   npm run build
   # or
   yarn build
   ```
   This will create an `out` directory with static HTML files.

5. **Export Static HTML** (for submission)
   ```bash
   npm run build
   # or
   yarn build
   ```
   The static HTML files will be automatically generated in the `out` directory, ready for submission. The `next.config.js` is configured with `output: 'export'` to enable static export.

## Features

- **Responsive Design**: Matches the Adobe XD template design
- **Patient Profile**: Displays Jessica Taylor's personal information
- **Blood Pressure Chart**: Interactive Chart.js graph showing blood pressure trends
- **Vital Signs**: Displays respiratory rate, temperature, and heart rate
- **Diagnostic List**: Table showing patient diagnoses and their status
- **Lab Results**: List of available lab test results
- **Static Export**: Can be exported to static HTML files

## API Integration

The application makes the following API calls (update endpoints based on actual API documentation):

1. **Search Patient**: `GET /patients?name=Jessica Taylor`
2. **Patient Details**: `GET /patients/{patientId}`
3. **Vital Signs**: `GET /patients/{patientId}/vital-signs`
4. **Diagnoses**: `GET /patients/{patientId}/diagnoses`
5. **Lab Results**: `GET /patients/{patientId}/lab-results`
6. **Blood Pressure**: `GET /patients/{patientId}/blood-pressure`

## Fallback Data

If the API is unavailable or returns an error, the application will display default sample data matching the design template. This ensures the UI is always visible and functional.

## Chart.js

The blood pressure chart is implemented using Chart.js with react-chartjs-2. The chart displays:
- Systolic blood pressure (pink line)
- Diastolic blood pressure (blue line)
- Time period selector (Last 6 months / Last 12 months)

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled

## Notes

- The application focuses only on displaying data for Jessica Taylor
- UI interactions not present in the template (search, dropdowns, etc.) are not implemented
- All source files are included (not minified) for review
- The application can be exported to static HTML files for easy submission

## Submission

After building, the `out` directory will contain all static HTML, CSS, and JavaScript files. You can zip this directory along with the source files for submission.
