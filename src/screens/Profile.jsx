import React from 'react';
import ScreenContainer from '../components/Layout/ScreenContainer';
import { Camera } from 'lucide-react';

const Profile = ({ onNavigate }) => {
    return (
        <ScreenContainer className="profile-screen-bg">
            <div className="profile-header">
                <h1 className="header-title">Account Settings</h1>
            </div>

            <div className="profile-content">
                <div className="profile-row">
                    <div className="avatar-container">
                        <img src="https://i.pravatar.cc/150?img=5" alt="Profile" className="avatar-img" />
                        <div className="camera-badge">
                            <Camera size={14} color="white" />
                        </div>
                    </div>
                    <div className="profile-info">
                        <h2 className="profile-name">Marry Doe</h2>
                        <p className="profile-email">Marry@Gmail.Com</p>
                    </div>
                </div>

                <p className="profile-bio">
                    Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
                </p>

                <div className="dashed-section">
                    {/* Dashed line managed by parent container or CSS border */}
                </div>

                <div className="dashed-section-bottom"></div>
            </div>

            <style>{`
        .profile-screen-bg {
          background-color: #F7F8F9;
        }
        .profile-header {
          padding: 24px;
          padding-bottom: 20px;
          background-color: white;
          border-bottom: 1px dashed #DDDDDD; /* Dashed line separator? Not in screenshot, screenshot has it lower */
          /* Actually screenshot 4 shows "Account Settings" top, then a light grey content area */
        }
        /* Let's adjust structure to match Screenshot 4 exactly:
           White Header "Account Settings"
           Grey Body with dashed lines? Actually the dashed lines are conceptual in the prompt "dashed border separators"? 
           Looking at Screenshot 4:
           - "Account Settings" is black text on white header.
           - Then a section with Profile Pic + Name + Email + Bio. 
           - Then a dashed line separator.
           - Then empty space with another dashed line at bottom?
        */
        .header-title {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
        }
        .profile-content {
          padding: 20px;
          /* The screenshot shows a card-like layout or just content in grey bg? 
             It looks like the whole screen is light grey, but the content is not in a white card. It's just there.
          */
        }
        .profile-row {
          display: flex;
          align-items: flex-start; /* Top aligned? or center? Screenshot shows top aligned avatar/text */
          gap: 20px;
          margin-bottom: 20px;
        }
        .avatar-container {
          position: relative;
          width: 76px;
          height: 76px;
        }
        .avatar-img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }
        .camera-badge {
          position: absolute;
          bottom: 0;
          right: 0;
          background-color: var(--primary-color);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid white;
        }
        .profile-info {
          padding-top: 10px;
        }
        .profile-name {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }
        .profile-email {
          font-size: 14px;
          color: var(--text-primary);
        }
        .profile-bio {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 30px;
          border-bottom: 1px dashed #CBCBCB;
          padding-bottom: 30px;
        }
        .dashed-section-bottom {
          border-bottom: 1px dashed #CBCBCB;
          margin-top: 300px; /* Push to bottom to mimic screenshot empty space */
        }
      `}</style>
        </ScreenContainer>
    );
};

export default Profile;
