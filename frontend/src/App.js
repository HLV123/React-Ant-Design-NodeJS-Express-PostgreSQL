import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, Layout, message } from 'antd';
import viVN from 'antd/locale/vi_VN';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';

import { Header, Footer } from './components';
import { HomePage, LoginPage, RegisterPage } from './pages';
import './styles/index.css';

dayjs.locale('vi');

const { Content } = Layout;

// Theme configuration
const theme = {
  token: {
    colorPrimary: '#8a63d2',
    colorLink: '#8a63d2',
    fontFamily: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
    borderRadius: 8,
  },
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing user session
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    message.success('Đăng xuất thành công!');
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#f9fafb',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 50,
            height: 50,
            border: '4px solid #e5e7eb',
            borderTopColor: '#8a63d2',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px',
          }} />
          <p style={{ color: '#6b7280' }}>Đang tải...</p>
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <ConfigProvider locale={viVN} theme={theme}>
      <Router>
        <Layout className="hetahira-layout">
          <Routes>
            {/* Auth pages without header/footer */}
            <Route 
              path="/login" 
              element={
                user ? <Navigate to="/" /> : <LoginPage onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/register" 
              element={
                user ? <Navigate to="/" /> : <RegisterPage onLogin={handleLogin} />
              } 
            />

            {/* Main pages with header/footer */}
            <Route
              path="*"
              element={
                <>
                  <Header user={user} onLogout={handleLogout} />
                  <Content>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/services" element={<HomePage />} />
                      <Route path="/booking" element={<HomePage />} />
                      <Route path="/about" element={<HomePage />} />
                      <Route path="/contact" element={<HomePage />} />
                      <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                  </Content>
                  <Footer />
                </>
              }
            />
          </Routes>
        </Layout>
      </Router>
    </ConfigProvider>
  );
}

export default App;
