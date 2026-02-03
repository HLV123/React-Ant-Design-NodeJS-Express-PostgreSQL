import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, message, Divider } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { authAPI } from '../../services/api';
import { images } from '../../assets/images';

const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const response = await authAPI.login(values);
      const { user, token } = response.data.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      onLogin(user);
      message.success('Đăng nhập thành công!');
      navigate('/');
    } catch (error) {
      message.error(error.response?.data?.message || 'Đăng nhập thất bại!');
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%)',
      padding: 20,
    }}>
      <Card
        style={{
          width: '100%',
          maxWidth: 420,
          borderRadius: 16,
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        }}
        bodyStyle={{ padding: '40px 32px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <img src={images.logo} alt="Hetahira" style={{ height: 60, marginBottom: 16 }} />
          <h2 style={{ margin: 0, color: '#1f2937', fontFamily: "'Playfair Display', serif" }}>
            Đăng Nhập
          </h2>
          <p style={{ color: '#6b7280', marginTop: 8 }}>
            Chào mừng bạn quay trở lại!
          </p>
        </div>

        <Form
          layout="vertical"
          onFinish={handleSubmit}
          autoComplete="off"
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Vui lòng nhập email hoặc số điện thoại' }]}
          >
            <Input
              size="large"
              prefix={<MailOutlined style={{ color: '#9ca3af' }} />}
              placeholder="Email hoặc số điện thoại"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined style={{ color: '#9ca3af' }} />}
              placeholder="Mật khẩu"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              block
              style={{
                height: 48,
                borderRadius: 24,
                background: 'linear-gradient(135deg, #8a63d2, #6b46c1)',
                border: 'none',
              }}
            >
              Đăng Nhập
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ margin: '24px 0' }}>
          <span style={{ color: '#9ca3af', fontSize: 14 }}>hoặc</span>
        </Divider>

        <p style={{ textAlign: 'center', marginBottom: 0, color: '#6b7280' }}>
          Chưa có tài khoản?{' '}
          <Link to="/register" style={{ color: '#8a63d2', fontWeight: 600 }}>
            Đăng ký ngay
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default LoginPage;
