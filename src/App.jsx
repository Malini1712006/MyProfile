import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ProfileProvider } from "./context/ProfileContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Modification from "./pages/Modification";
import "./styles.css";

function App() {
  return (
    <ProfileProvider>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/modify" element={<Modification />} />
        </Routes>
      </Router>
    </ProfileProvider>
  );
}

export default App;
