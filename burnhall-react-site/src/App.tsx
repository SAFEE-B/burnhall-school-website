import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CampusLifePage from './pages/CampusLifePage';
import AdmissionPage from './pages/AdmissionPage';
import AcademicsPage from './pages/AcademicsPage';
import BoardingLifePage from './pages/BoardingLifePage';
import GalleryPage from './pages/GalleryPage';
import PublicationsPage from './pages/PublicationsPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="campus-life" element={<CampusLifePage />} />
          <Route path="admission" element={<AdmissionPage />} />
          <Route path="academics" element={<AcademicsPage />} />
          <Route path="boarding-life" element={<BoardingLifePage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="publications" element={<PublicationsPage />} />
        </Route>
        
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;
