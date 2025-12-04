import { createContext, useState } from 'react';

export const ProfileContext = createContext();

export function ProfileProvider({ children }) {
  const [profileData, setProfileData] = useState({
    name: 'Malini',
    bio: "I'm Malini, an IT student who loves coding and solving problems. I enjoy learning new technologies and improving my skills whenever I get the chance. I'm always curious and open to exploring new opportunities that help me grow, both personally and professionally.",
    imageUrl: 'https://via.placeholder.com/150',
    class: 'III IT',
    schooling: 'ABC Matric Hr Sec School',
    degree: 'B.Tech Information Technology',
    marks: [
      { subject: 'Maths', marks: 95 },
      { subject: 'Physics', marks: 92 },
      { subject: 'Chemistry', marks: 90 }
    ]
  });

  const updateProfileData = (newData) => {
    setProfileData(prevData => ({ ...prevData, ...newData }));
  };

  return (
    <ProfileContext.Provider value={{ profileData, updateProfileData }}>
      {children}
    </ProfileContext.Provider>
  );
}
