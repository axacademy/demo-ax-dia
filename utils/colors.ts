export const getScoreColorClasses = (score: number): { text: string; bg: string; border: string; fill: string } => {
  if (score >= 4.5) {
    // Excellent: Bright Green
    return { text: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30', fill: '#4ade80' };
  }
  if (score >= 4.0) {
    // Good: Teal
    return { text: 'text-teal-400', bg: 'bg-teal-500/10', border: 'border-teal-500/30', fill: '#2dd4bf' };
  }
  if (score >= 3.0) {
    // Average: Blue
    return { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30', fill: '#60a5fa' };
  }
  if (score >= 2.0) {
    // Needs Improvement: Yellow/Amber
    return { text: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', fill: '#facc15' };
  }
  // Critical: Red
  return { text: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', fill: '#f87171' };
};
