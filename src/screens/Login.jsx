import React, { useState } from 'react';
import ScreenContainer from '../components/Layout/ScreenContainer';
import Button from '../components/Button/Button';
import FloatingLabelInput from '../components/Input/FloatingLabelInput';

const Login = ({ onNavigate }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <ScreenContainer>
            <div className="login-content">
                <h1 className="title">Signin to your <br /> PopX account</h1>
                <p className="subtitle">
                    Lorem ipsum dolor sit amet, m consectetur adipiscing elit,
                </p>

                <form className="login-form">
                    <FloatingLabelInput
                        label="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <FloatingLabelInput
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <Button variant="grey" onClick={() => onNavigate('profile')}>
                        Login
                    </Button>
                </form>
            </div>

            <style>{`
        .login-content {
          padding: 24px;
        }
        .title {
          font-size: 28px;
          font-weight: 600; /* As per visual */
          color: var(--text-primary);
          margin-bottom: 14px;
          margin-top: 20px;
          line-height: 1.2;
        }
        .subtitle {
          font-size: 18px;
          color: var(--text-secondary);
          margin-bottom: 30px;
          line-height: 1.4;
        }
        .login-form {
          margin-top: 20px;
        }
      `}</style>
        </ScreenContainer>
    );
};

export default Login;
