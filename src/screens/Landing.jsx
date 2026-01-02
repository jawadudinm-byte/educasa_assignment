import React from 'react';
import ScreenContainer from '../components/Layout/ScreenContainer';
import Button from '../components/Button/Button';

const Landing = ({ onNavigate }) => {
    return (
        <ScreenContainer className="landing-screen">
            <div className="landing-content">
                <h1 className="title">Welcome to PopX</h1>
                <p className="subtitle">
                    Lorem ipsum dolor sit amet, m consectetur adipiscing elit,
                </p>

                <div className="button-group">
                    <Button variant="primary" onClick={() => onNavigate('signup')}>
                        Create Account
                    </Button>
                    <Button variant="light" className="mt-10" onClick={() => onNavigate('login')}>
                        Already Registered? Login
                    </Button>
                </div>
            </div>

            <style>{`
        .landing-screen {
          padding-bottom: 30px;
          justify-content: flex-end; /* Align content to bottom */
        }
        .landing-content {
          padding: 24px;
        }
        .title {
          font-size: 28px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 10px;
        }
        .subtitle {
          font-size: 18px;
          color: var(--text-secondary);
          margin-bottom: 30px;
          line-height: 1.4;
        }
        .button-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .mt-10 {
          margin-top: 10px;
        }
      `}</style>
        </ScreenContainer>
    );
};

export default Landing;
