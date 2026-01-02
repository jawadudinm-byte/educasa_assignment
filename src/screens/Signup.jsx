import React, { useState } from 'react';
import ScreenContainer from '../components/Layout/ScreenContainer';
import Button from '../components/Button/Button';
import FloatingLabelInput from '../components/Input/FloatingLabelInput';

const Signup = ({ onNavigate }) => {
    const [formData, setFormData] = useState({
        fullName: 'Marry Doe',
        phone: 'Marry Doe',
        email: 'Marry Doe',
        password: 'Marry Doe',
        company: 'Marry Doe',
        isAgency: 'yes'
    });

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <ScreenContainer>
            <div className="signup-content">
                <h1 className="title">Create your <br /> PopX account</h1>

                <form className="signup-form">
                    <FloatingLabelInput
                        label="Full Name"
                        required
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                    />
                    <FloatingLabelInput
                        label="Phone number"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                    />
                    <FloatingLabelInput
                        label="Email address"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                    />
                    <FloatingLabelInput
                        label="Password"
                        required
                        type="password"
                        value={formData.password}
                        onChange={(e) => handleChange('password', e.target.value)}
                    />
                    <FloatingLabelInput
                        label="Company name"
                        value={formData.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                    />

                    <div className="radio-group-container">
                        <label className="radio-label">Are you an Agency?<span className="required-star">*</span></label>
                        <div className="radio-options">
                            <label className="radio-option">
                                <input
                                    type="radio"
                                    name="isAgency"
                                    value="yes"
                                    checked={formData.isAgency === 'yes'}
                                    onChange={(e) => handleChange('isAgency', e.target.value)}
                                />
                                <span className="radio-text">Yes</span>
                            </label>
                            <label className="radio-option">
                                <input
                                    type="radio"
                                    name="isAgency"
                                    value="no"
                                    checked={formData.isAgency === 'no'}
                                    onChange={(e) => handleChange('isAgency', e.target.value)}
                                />
                                <span className="radio-text">No</span>
                            </label>
                        </div>
                    </div>

                    <Button variant="primary" className="mt-signup" onClick={() => onNavigate('profile')}>
                        Create Account
                    </Button>
                </form>
            </div>

            <style>{`
        .signup-content {
          padding: 24px;
        }
        .title {
          font-size: 28px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 30px;
          margin-top: 20px;
          line-height: 1.2;
        }
        .signup-form {
          margin-top: 20px;
        }
        .radio-group-container {
          margin-bottom: 30px;
        }
        .radio-label {
          display: block;
          font-size: 14px;
          color: var(--text-primary);
          margin-bottom: 10px;
          font-weight: 500;
        }
        .radio-options {
          display: flex;
          gap: 20px;
        }
        .radio-option {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }
        .radio-text {
          font-size: 14px;
          color: var(--text-primary);
        }
        input[type="radio"] {
          accent-color: var(--primary-color);
          width: 18px;
          height: 18px;
        }
        .mt-signup {
          margin-top: 20px; /* Reduced margin compared to Login */
          margin-bottom: 20px;
        }
        .required-star {
          color: var(--error-color);
        }
      `}</style>
        </ScreenContainer>
    );
};

export default Signup;
