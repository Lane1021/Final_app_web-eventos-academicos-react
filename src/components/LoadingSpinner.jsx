import React from 'react';

function LoadingSpinner({ text = 'Cargando información...' }) {
  return (
    <div className="text-center py-5" role="status">
      <div className="spinner-border text-primary" aria-hidden="true"></div>
      <p className="mt-2 text-muted mb-0">{text}</p>
    </div>
  );
}

export default LoadingSpinner;
