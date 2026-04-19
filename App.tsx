
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { NotificationProvider } from './components/NotificationSystem';
import { AuthProvider } from './context/AuthContext';
import { RequestProvider } from './context/RequestContext';
import { DocumentProvider } from './context/DocumentContext';
import { ImageProvider } from './context/ImageContext';
import { ThemeProvider } from './context/ThemeContext';

// Lazy loading components for performance optimization
const Home = lazy(() => import('./pages/Home'));
const Commune = lazy(() => import('./pages/Commune'));
const Services = lazy(() => import('./pages/Services'));
const Procedures = lazy(() => import('./pages/Procedures'));
const Documents = lazy(() => import('./pages/Documents'));
const Contact = lazy(() => import('./pages/Contact'));
const Actualites = lazy(() => import('./pages/Actualites'));
const Projects = lazy(() => import('./pages/Projects'));
const Login = lazy(() => import('./pages/Login'));
const DashboardCitizen = lazy(() => import('./pages/DashboardCitizen'));
const DashboardAgent = lazy(() => import('./pages/DashboardAgent'));

// Loading fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="w-16 h-16 border-4 border-zig-green border-t-zig-gold rounded-full animate-spin"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <NotificationProvider>
      <AuthProvider>
        <ThemeProvider>
          <RequestProvider>
            <DocumentProvider>
              <ImageProvider>
                <HashRouter>
                  <Suspense fallback={<PageLoader />}>
                    <Routes>
                      <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="commune" element={<Commune />} />
                        <Route path="services" element={<Services />} />
                        <Route path="demarches" element={<Procedures />} />
                        <Route path="projets" element={<Projects />} />
                        <Route path="actualites" element={<Actualites />} />
                        <Route path="documents" element={<Documents />} />
                        <Route path="contact" element={<Contact />} />
                        <Route path="login" element={<Login />} />
                        <Route path="dashboard" element={<DashboardCitizen />} />
                        <Route path="admin-dashboard" element={<DashboardAgent />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Route>
                    </Routes>
                  </Suspense>
                </HashRouter>
              </ImageProvider>
            </DocumentProvider>
          </RequestProvider>
        </ThemeProvider>
      </AuthProvider>
    </NotificationProvider>
  );
};

export default App;
