import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from '@context/AuthContext';
import { PlayerProvider } from '@context/PlayerContext';
import { ChildProvider } from '@context/ChildContext';
import Home from '@pages/Home';
import Login from '@pages/Login';
import Register from '@pages/Register';
import Library from '@pages/Library';
import StoryPage from '@pages/StoryPage';
import Player from '@pages/Player';
import CreateChild from '@pages/CreateChild';
import ChildProfile from '@pages/ChildProfile';
import Profile from '@pages/Profile';
import Bookmarks from '@pages/Bookmarks';
import AdminDashboard from '@pages/Admin/AdminDashboard';
import UploadStory from '@pages/Admin/UploadStory';
import Navbar from '@components/common/Navbar';
import ProtectedRoute from '@components/common/ProtectedRoute';
import '@styles/theme.css';
import '@styles/globals.css';
import '@styles/components.css';
import '@styles/child-friendly.css';
import '@styles/aesthetic.css';

// Layout component to conditionally show navbar
const Layout = ({ children }) => {
  const location = useLocation();
  const hideNavbarPaths = ['/login', '/register'];
  const shouldHideNavbar = hideNavbarPaths.includes(location.pathname);

  return (
    <div className="app-layout">
      {!shouldHideNavbar && <Navbar />}
      <main className={shouldHideNavbar ? 'main-content-full' : 'main-content'}>
        {children}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <ChildProvider>
        <PlayerProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/library" element={<Library />} />
                <Route path="/story/:id" element={<StoryPage />} />

                {/* Protected User Routes */}
                <Route
                  path="/player/:id"
                  element={
                    <ProtectedRoute>
                      <Player />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/create-child"
                  element={
                    <ProtectedRoute>
                      <CreateChild />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/child/:id"
                  element={
                    <ProtectedRoute>
                      <ChildProfile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/bookmarks"
                  element={
                    <ProtectedRoute>
                      <Bookmarks />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                {/* Protected Admin Routes */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/upload"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <UploadStory />
                    </ProtectedRoute>
                  }
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </PlayerProvider>
      </ChildProvider>
    </AuthProvider>
  );
}

export default App;
