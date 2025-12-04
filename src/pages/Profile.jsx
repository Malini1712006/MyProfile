import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProfileContext } from '../context/ProfileContext';

export default function Profile() {
  const { profileData } = useContext(ProfileContext);

  return (
    <div className="container">
      <h1>Profile</h1>

      <div className="profile-card">
        <img src={profileData.imageUrl} alt="Profile" className="profile-img" />
        
        <h2>{profileData.name}</h2>
        <p>{profileData.bio}</p>
        
        <Link to="/modify" className="btn-modify">Modify Profile</Link>
      </div>
    </div>
  );
}
