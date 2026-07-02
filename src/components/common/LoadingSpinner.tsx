import './LoadingSpinner.scss';

interface LoadingSpinnerProps {
  label?: string;
}

function LoadingSpinner({ label }: LoadingSpinnerProps) {
  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <div className="loading-spinner__ring" />
      {label && <p>{label}</p>}
    </div>
  );
}

export default LoadingSpinner;
