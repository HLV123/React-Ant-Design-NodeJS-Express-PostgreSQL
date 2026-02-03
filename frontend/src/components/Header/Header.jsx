import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, Button, Dropdown, Avatar } from 'antd';
import { 
  UserOutlined, 
  LogoutOutlined, 
  CalendarOutlined,
  SettingOutlined 
} from '@ant-design/icons';
import { images } from '../../assets/images';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { key: '/', label: 'Trang chủ' },
    { key: '/services', label: 'Dịch vụ' },
    { key: '/booking', label: 'Đặt lịch' },
    { key: '/about', label: 'Về chúng tôi' },
    { key: '/contact', label: 'Liên hệ' },
  ];

  const userMenuItems = [
    {
      key: 'bookings',
      icon: <CalendarOutlined />,
      label: 'Lịch đặt của tôi',
      onClick: () => navigate('/my-bookings'),
    },
    {
      key: 'profile',
      icon: <SettingOutlined />,
      label: 'Cài đặt tài khoản',
      onClick: () => navigate('/profile'),
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Đăng xuất',
      onClick: onLogout,
    },
  ];

  return (
    <header className="hetahira-header">
      <div className="header-content">
        <Link to="/" className="hetahira-logo">
          <img src={images.logo} alt="Hetahira Salon" />
        </Link>

        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems.map(item => ({
            ...item,
            label: <Link to={item.key}>{item.label}</Link>,
          }))}
          style={{ flex: 1, justifyContent: 'center', minWidth: 0 }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {user ? (
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <Avatar 
                  style={{ backgroundColor: '#8a63d2' }}
                  icon={<UserOutlined />}
                >
                  {user.name?.charAt(0).toUpperCase()}
                </Avatar>
                <span style={{ fontWeight: 500 }}>{user.name}</span>
              </div>
            </Dropdown>
          ) : (
            <>
              <Button onClick={() => navigate('/login')}>
                Đăng nhập
              </Button>
              <Button 
                type="primary" 
                onClick={() => navigate('/register')}
                style={{
                  background: 'linear-gradient(135deg, #8a63d2, #6b46c1)',
                  border: 'none',
                }}
              >
                Đăng ký
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
