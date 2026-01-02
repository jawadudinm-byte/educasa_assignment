import React from 'react';
import './ScreenContainer.css';

const ScreenContainer = ({ children, className = '' }) => {
  return (
    <div className={`screen-container ${className}`}>
      <div className="status-bar-placeholder">
        {/* Placeholder for status bar if needed, or just padding */}
      </div>
      {children}
    </div>
  );
};

export default ScreenContainer;
