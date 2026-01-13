export default function ConversionBadge({ probability }) {
  if (!probability) return null;
  
  const percentage = Math.round(probability * 100);
  const getVariant = () => {
    if (percentage >= 70) return 'high';
    if (percentage >= 40) return 'medium';
    return 'low';
  };

  return (
    <span className={`conversion-badge conversion-badge-${getVariant()}`}>
      {percentage}%
    </span>
  );
}





