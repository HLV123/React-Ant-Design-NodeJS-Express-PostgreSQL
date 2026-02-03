import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="hetahira-footer">
      <svg className="footer-wave" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path fill="currentColor" fillOpacity="1" d="M0,224L48,218.7C96,213,192,203,288,186.7C384,171,480,149,576,154.7C672,160,768,192,864,192C960,192,1056,160,1152,144C1248,128,1344,128,1392,128L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
      </svg>
      
      <div className="footer-content">
        <div className="footer-section">
          <h3>
            <i className="fas fa-spa"></i>
            HETAHIRA SALON
          </h3>
          <p>Nơi nghệ thuật tạo mẫu tóc đạt đến đỉnh cao hoàn hảo</p>
          <p><i className="fas fa-map-marker-alt" style={{ marginRight: 8 }}></i> 123 Nguyễn Huệ, Q.1, TP.HCM</p>
          <p><i className="fas fa-phone" style={{ marginRight: 8 }}></i> 1900 1234</p>
          <p><i className="fas fa-envelope" style={{ marginRight: 8 }}></i> info@hetahira.vn</p>
          <div className="social-icons">
            <a href="https://facebook.com" className="social-icon" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com" className="social-icon" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://tiktok.com" className="social-icon" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-tiktok"></i>
            </a>
            <a href="https://youtube.com" className="social-icon" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>
            <i className="fas fa-scissors"></i>
            Dịch Vụ
          </h3>
          <Link to="/services"><i className="fas fa-cut" style={{ marginRight: 8 }}></i> Cắt tóc nam/nữ</Link>
          <Link to="/services"><i className="fas fa-water" style={{ marginRight: 8 }}></i> Uốn/Duỗi tóc</Link>
          <Link to="/services"><i className="fas fa-palette" style={{ marginRight: 8 }}></i> Nhuộm màu thời trang</Link>
          <Link to="/services"><i className="fas fa-heart" style={{ marginRight: 8 }}></i> Phục hồi & Chăm sóc</Link>
          <Link to="/services"><i className="fas fa-gem" style={{ marginRight: 8 }}></i> Dịch vụ cao cấp</Link>
        </div>

        <div className="footer-section">
          <h3>
            <i className="fas fa-link"></i>
            Liên Kết
          </h3>
          <Link to="/about"><i className="fas fa-building" style={{ marginRight: 8 }}></i> Về chúng tôi</Link>
          <Link to="/careers"><i className="fas fa-briefcase" style={{ marginRight: 8 }}></i> Tuyển dụng</Link>
          <Link to="/blog"><i className="fas fa-newspaper" style={{ marginRight: 8 }}></i> Tin tức & Blog</Link>
          <Link to="/gallery"><i className="fas fa-images" style={{ marginRight: 8 }}></i> Bộ sưu tập</Link>
          <Link to="/partners"><i className="fas fa-handshake" style={{ marginRight: 8 }}></i> Đối tác</Link>
        </div>

        <div className="footer-section">
          <h3>
            <i className="fas fa-clock"></i>
            Giờ Làm Việc
          </h3>
          <p><strong>Thứ 2 - Thứ 6:</strong> 9:00 - 21:00</p>
          <p><strong>Thứ 7 - Chủ nhật:</strong> 8:00 - 22:00</p>
          <p style={{ marginTop: 25, color: 'rgba(255,255,255,0.9)' }}>
            <i className="fas fa-shield-alt" style={{ marginRight: 8 }}></i> Đã đăng ký & bảo hộ bởi Bộ Công Thương
          </p>
          <div style={{ 
            marginTop: 20, 
            padding: 15, 
            background: 'rgba(255,255,255,0.05)', 
            borderRadius: 8 
          }}>
            <p style={{ margin: 0, fontSize: 14 }}>
              <i className="fas fa-truck" style={{ marginRight: 8 }}></i> 
              Miễn phí đón khách trong bán kính 5km
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Hetahira Hair Salon. All rights reserved. | 
        <span style={{ marginLeft: 5, color: '#a78bfa' }}>
          Crafted with <i className="fas fa-heart" style={{ color: '#ef4444' }}></i> using React & Ant Design
        </span>
      </div>
    </footer>
  );
};

export default Footer;
