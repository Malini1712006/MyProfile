import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProfileContext } from '../context/ProfileContext';

export default function Modification() {
  const { profileData, updateProfileData } = useContext(ProfileContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: profileData.name,
    bio: profileData.bio,
    imageUrl: profileData.imageUrl,
    class: profileData.class,
    schooling: profileData.schooling,
    degree: profileData.degree
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'schooling') {
      if (/\d/.test(value)) {
        alert('Schooling field should not contain numbers!');
        return;
      }
    }

    if (name === 'degree') {
      if (/\d/.test(value)) {
        alert('Degree field should not contain numbers!');
        return;
      }
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfileData(formData);
    alert('Profile updated successfully!');
    navigate('/profile');
  };

  return (
    <div className="container">
      <h1>Modify Profile</h1>
      
      <form onSubmit={handleSubmit} className="modification-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">Profile Image URL:</label>
          <input
            type="url"
            id="imageUrl"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="form-group">
          <label htmlFor="bio">Bio:</label>
          <textarea
            id="bio"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows="5"
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="class">Class:</label>
          <input
            type="text"
            id="class"
            name="class"
            value={formData.class}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="schooling">Schooling:</label>
          <input
            type="text"
            id="schooling"
            name="schooling"
            value={formData.schooling}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="degree">Degree:</label>
          <input
            type="text"
            id="degree"
            name="degree"
            value={formData.degree}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-submit">Save Changes</button>
        <button type="button" className="btn-cancel" onClick={() => navigate('/profile')}>Cancel</button>
      </form>
    </div>
  );
}
