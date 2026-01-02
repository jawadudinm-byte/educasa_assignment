import React from 'react';
import './FloatingLabelInput.css';

const FloatingLabelInput = ({ label, type = 'text', value, onChange, placeholder = ' ', required = false, ...props }) => {
    return (
        <div className="floating-label-input">
            <input
                type={type}
                className="form-control"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                {...props}
            />
            <label className="form-label">
                {label}{required && <span className="required-star">*</span>}
            </label>
        </div>
    );
};

export default FloatingLabelInput;
