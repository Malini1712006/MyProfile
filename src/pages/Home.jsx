import { useContext } from 'react';
import { ProfileContext } from '../context/ProfileContext';

export default function Home() {
  const { profileData } = useContext(ProfileContext);

  return (
    <div className="container">
      <h1>Bio Data</h1>

      <div className="section">
        <h2>Basic Details</h2>
        <table className="info-table">
          <tbody>
            <tr><td>Name</td><td>{profileData.name}</td></tr>
            <tr><td>Class</td><td>{profileData.class}</td></tr>
            <tr><td>Schooling</td><td>{profileData.schooling}</td></tr>
            <tr><td>Degree</td><td>{profileData.degree}</td></tr>
          </tbody>
        </table>
      </div>

      <div className="section">
        <h2>Marks</h2>
        <table className="info-table">
          <thead>
            <tr><th>Subject</th><th>Marks</th></tr>
          </thead>
          <tbody>
            {profileData.marks.map((mark, index) => (
              <tr key={index}>
                <td>{mark.subject}</td>
                <td>{mark.marks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
