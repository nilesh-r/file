// Utility functions for generating unique avatar images based on names

/**
 * Generate a unique avatar URL based on a person's name
 * Uses UI Avatars service with unique colors based on name hash
 */
export function generateAvatarUrl(name: string, size: number = 128): string {
  const encodedName = encodeURIComponent(name);
  
  // Generate a consistent color based on the name (simple hash)
  const hash = name.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc);
  }, 0);
  
  // Generate a color from the hash (using teal/pink/blue palette)
  const colors = ['14B8A6', 'EC4899', '3B82F6', '8B5CF6', 'F59E0B', '10B981'];
  const colorIndex = Math.abs(hash) % colors.length;
  const backgroundColor = colors[colorIndex];
  
  return `https://ui-avatars.com/api/?name=${encodedName}&background=${backgroundColor}&color=fff&size=${size}&bold=true&font-size=0.4&length=2`;
}

/**
 * Generate avatar for doctor profile
 */
export function generateDoctorAvatar(name: string, size: number = 128): string {
  const encodedName = encodeURIComponent(name);
  // Doctors use teal color scheme
  return `https://ui-avatars.com/api/?name=${encodedName}&background=14B8A6&color=fff&size=${size}&bold=true&font-size=0.5&length=2`;
}

/**
 * Get patient image path if a specific image exists, otherwise generate avatar
 */
export function getPatientImage(name: string, size: number = 128): string {
  // Map patient names to their image files
  const patientImageMap: { [key: string]: string } = {
    'Emily Williams': '/emily-williams.png',
    'Jessica Taylor': '/jessica-taylor.png',
    'Dr. Jose Simmons': '/dr-jose-simmons.png',
  };

  const imagePath = patientImageMap[name];
  if (imagePath) {
    return imagePath;
  }

  // Fallback to generated avatar
  return generatePatientAvatar(name, size);
}

/**
 * Generate avatar for patient profile
 */
export function generatePatientAvatar(name: string, size: number = 128): string {
  const encodedName = encodeURIComponent(name);
  // Patients use pink color scheme
  return `https://ui-avatars.com/api/?name=${encodedName}&background=EC4899&color=fff&size=${size}&bold=true&font-size=0.4&length=2`;
}

