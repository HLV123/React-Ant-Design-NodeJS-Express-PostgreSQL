import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Button, 
  Steps, 
  Form, 
  Input, 
  DatePicker, 
  message, 
  Modal, 
  Row, 
  Col, 
  Card, 
  Divider, 
  Tag,
  Spin
} from 'antd';
import dayjs from 'dayjs';
import { images } from '../../assets/images';
import { ServiceCard, StylistCard } from '../../components';
import { servicesAPI, stylistsAPI, bookingsAPI } from '../../services/api';

const { TextArea } = Input;

// Static data fallback
const staticServices = [
  {
    id: 1,
    name: 'Cắt Tóc Nam Cao Cấp',
    description: 'Tư vấn và cắt tóc chuyên nghiệp với công nghệ hiện đại, phù hợp với khuôn mặt và phong cách cá nhân',
    price: 200000,
    duration: 45,
    icon: '✂️',
    badge: 'Phổ biến',
    color: '#667eea',
  },
  {
    id: 2,
    name: 'Uốn Tóc Premium',
    description: 'Công nghệ uốn Nhật Bản không hóa chất, giữ nếp tự nhiên và bảo vệ tóc tối ưu',
    price: 1200000,
    duration: 150,
    icon: '🌀',
    badge: 'Cao cấp',
    color: '#9f7aea',
  },
  {
    id: 3,
    name: 'Nhuộm Tóc Thời Trang',
    description: 'Màu nhuộm đa dạng từ Ombre, Balayage đến Lived-in Color với công nghệ châu Âu',
    price: 800000,
    duration: 90,
    icon: '🎨',
    badge: 'Hot',
    color: '#ed8936',
  },
  {
    id: 4,
    name: 'Gội Đầu Spa',
    description: 'Thư giãn với liệu trình gội đầu spa 5 bước, massage cổ vai gáy chuyên sâu',
    price: 250000,
    duration: 40,
    icon: '💆',
    badge: 'Thư giãn',
    color: '#38b2ac',
  },
  {
    id: 5,
    name: 'Phục Hồi Tóc Nano',
    description: 'Liệu trình phục hồi tóc hư tổn với Keratin và Protein tái tạo cấu trúc tóc',
    price: 950000,
    duration: 90,
    icon: '✨',
    badge: 'Đặc biệt',
    color: '#f56565',
  },
  {
    id: 6,
    name: 'Combo VIP',
    description: 'Gói trải nghiệm đầy đủ: Cắt + Gội + Nhuộm/Uốn + Chăm sóc sâu',
    price: 1800000,
    duration: 180,
    icon: '👑',
    badge: 'VIP',
    color: '#d53f8c',
  },
];

const staticStylists = [
  {
    id: 1,
    name: 'Nguyễn Văn Tùng',
    level: 'Master Stylist',
    rating: 5.0,
    experience: '12 năm',
    specialties: ['Tóc nam', 'Uốn cao cấp'],
    availability: 'high',
  },
  {
    id: 2,
    name: 'Trần Minh Anh',
    level: 'Senior Stylist',
    rating: 4.9,
    experience: '8 năm',
    specialties: ['Nhuộm màu', 'Tóc nữ'],
    availability: 'medium',
  },
  {
    id: 3,
    name: 'Lê Hoàng Long',
    level: 'Creative Director',
    rating: 5.0,
    experience: '15 năm',
    specialties: ['Tạo mẫu', 'Tóc cưới'],
    availability: 'low',
  },
  {
    id: 4,
    name: 'Phạm Thu Hà',
    level: 'Senior Stylist',
    rating: 4.8,
    experience: '6 năm',
    specialties: ['Phục hồi', 'Chăm sóc'],
    availability: 'high',
  },
];

const HomePage = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedStylist, setSelectedStylist] = useState(null);
  const [bookingDate, setBookingDate] = useState(null);
  const [bookingTime, setBookingTime] = useState(null);
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState(staticServices);
  const [stylists, setStylists] = useState(staticStylists);
  const [timeSlots, setTimeSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Fetch services and stylists
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, stylistsRes] = await Promise.all([
          servicesAPI.getAll({ active: true }),
          stylistsAPI.getAll({ active: true }),
        ]);
        if (servicesRes.data?.data?.length) {
          setServices(servicesRes.data.data);
        }
        if (stylistsRes.data?.data?.length) {
          setStylists(stylistsRes.data.data);
        }
      } catch (error) {
        console.log('Using static data');
      }
    };
    fetchData();
  }, []);

  // Fetch time slots when stylist and date are selected
  useEffect(() => {
    const fetchTimeSlots = async () => {
      if (!selectedStylist || !bookingDate) return;
      
      setLoadingSlots(true);
      try {
        const res = await stylistsAPI.getAvailability(selectedStylist.id, {
          date: bookingDate.format('YYYY-MM-DD'),
          serviceId: selectedService?.id,
        });
        if (res.data?.data?.slots) {
          setTimeSlots(res.data.data.slots);
        }
      } catch (error) {
        // Generate static time slots
        const slots = [];
        for (let h = 9; h <= 20; h++) {
          slots.push({ time: `${h.toString().padStart(2, '0')}:00`, available: Math.random() > 0.3 });
          if (h < 20) {
            slots.push({ time: `${h.toString().padStart(2, '0')}:30`, available: Math.random() > 0.3 });
          }
        }
        setTimeSlots(slots);
      }
      setLoadingSlots(false);
    };
    fetchTimeSlots();
  }, [selectedStylist, bookingDate, selectedService]);

  const steps = [
    { title: 'Chọn dịch vụ', icon: <i className="fas fa-spa"></i> },
    { title: 'Chọn stylist', icon: <i className="fas fa-user-tie"></i> },
    { title: 'Chọn thời gian', icon: <i className="fas fa-calendar-check"></i> },
  ];

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setCurrentStep(1);
    message.success(`Đã chọn dịch vụ: ${service.name}`);
  };

  const handleStylistSelect = (stylist) => {
    setSelectedStylist(stylist);
    message.info(`Đã chọn stylist: ${stylist.name} - ${stylist.level}`);
  };

  const handleBooking = async (values) => {
    if (!selectedService || !selectedStylist || !bookingDate || !bookingTime) {
      message.warning('Vui lòng điền đầy đủ thông tin đặt lịch!');
      return;
    }

    setLoading(true);
    
    try {
      const bookingData = {
        serviceId: selectedService.id,
        stylistId: selectedStylist.id,
        customerName: values.name,
        customerPhone: values.phone,
        customerEmail: values.email,
        bookingDate: bookingDate.format('YYYY-MM-DD'),
        bookingTime: bookingTime,
        note: values.note,
      };

      await bookingsAPI.create(bookingData);

      Modal.success({
        title: (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 40,
              height: 40,
              background: 'linear-gradient(135deg, #8a63d2, #6b46c1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: 20,
            }}>
              ✓
            </div>
            <span>Đặt Lịch Thành Công!</span>
          </div>
        ),
        content: (
          <div style={{ marginTop: 24 }}>
            <Card style={{ background: 'linear-gradient(135deg, #f6f8ff, #f0f4ff)', border: '1px solid #e0e7ff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 20 }}>
                <div style={{
                  width: 60,
                  height: 60,
                  background: 'linear-gradient(135deg, #8a63d2, #6b46c1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: 28,
                }}>
                  {selectedService.icon}
                </div>
                <div>
                  <h3 style={{ margin: 0 }}>{selectedService.name}</h3>
                  <p style={{ margin: 0, color: '#8a63d2', fontWeight: 'bold' }}>
                    {new Intl.NumberFormat('vi-VN').format(selectedService.price)}đ
                  </p>
                </div>
              </div>
              
              <Divider style={{ margin: '16px 0' }} />
              
              <Row gutter={16}>
                <Col span={12}>
                  <p style={{ marginBottom: 8, color: '#6b7280' }}>
                    <i className="fas fa-user" style={{ marginRight: 8 }}></i> Stylist
                  </p>
                  <p style={{ fontWeight: 'bold', margin: 0 }}>{selectedStylist.name}</p>
                </Col>
                <Col span={12}>
                  <p style={{ marginBottom: 8, color: '#6b7280' }}>
                    <i className="fas fa-calendar" style={{ marginRight: 8 }}></i> Thời gian
                  </p>
                  <p style={{ fontWeight: 'bold', margin: 0 }}>
                    {bookingDate?.format('DD/MM/YYYY')} lúc {bookingTime}
                  </p>
                </Col>
              </Row>
              
              <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={12}>
                  <p style={{ marginBottom: 8, color: '#6b7280' }}>
                    <i className="fas fa-user-tag" style={{ marginRight: 8 }}></i> Khách hàng
                  </p>
                  <p style={{ fontWeight: 'bold', margin: 0 }}>{values.name}</p>
                </Col>
                <Col span={12}>
                  <p style={{ marginBottom: 8, color: '#6b7280' }}>
                    <i className="fas fa-phone" style={{ marginRight: 8 }}></i> Điện thoại
                  </p>
                  <p style={{ fontWeight: 'bold', margin: 0 }}>{values.phone}</p>
                </Col>
              </Row>
            </Card>
            
            <div style={{
              marginTop: 24,
              padding: 16,
              background: '#f0fff4',
              border: '1px solid #c6f6d5',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}>
              <div style={{
                width: 32,
                height: 32,
                background: '#48bb78',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}>
                <i className="fas fa-check"></i>
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 'bold', color: '#22543d' }}>
                  Xác nhận đã nhận đơn đặt lịch!
                </p>
                <p style={{ margin: '4px 0 0 0', color: '#38a169' }}>
                  Chúng tôi sẽ gọi điện xác nhận trong vòng 15 phút.
                </p>
              </div>
            </div>
          </div>
        ),
        width: 600,
        okText: 'Đóng',
        okButtonProps: {
          style: {
            background: 'linear-gradient(135deg, #8a63d2, #6b46c1)',
            border: 'none',
          },
        },
        onOk: () => {
          // Reset form
          setCurrentStep(0);
          setSelectedService(null);
          setSelectedStylist(null);
          setBookingDate(null);
          setBookingTime(null);
          form.resetFields();
        },
      });
    } catch (error) {
      message.error(error.response?.data?.message || 'Đặt lịch thất bại, vui lòng thử lại!');
    }
    
    setLoading(false);
  };

  const scrollToBooking = () => {
    document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="hetahira-hero"
        style={{ backgroundImage: `url(${images.heroBg})` }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content animate-fadein">
          <h1 className="hero-title">Hetahira Hair Salon</h1>
          <p className="hero-subtitle">
            Nơi nghệ thuật tạo mẫu tóc đạt đến đỉnh cao hoàn hảo.<br/>
            Trải nghiệm dịch vụ đẳng cấp 5 sao ngay hôm nay.
          </p>
          <Button 
            type="primary" 
            size="large"
            onClick={scrollToBooking}
            className="animate-float"
            style={{
              height: 56,
              padding: '0 40px',
              fontSize: 18,
              borderRadius: 28,
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              border: 'none',
              boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)',
            }}
          >
            <i className="fas fa-magic" style={{ marginRight: 10 }}></i>
            Bắt Đầu Trải Nghiệm
          </Button>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">15K+</span>
              <span className="stat-label">Khách hàng</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">18+</span>
              <span className="stat-label">Năm kinh nghiệm</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4.9★</span>
              <span className="stat-label">Đánh giá</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Hài lòng</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="hetahira-content">
        <div className="booking-section" id="booking-section">
          <Steps 
            current={currentStep} 
            items={steps.map(step => ({
              ...step,
              title: (
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {step.icon} {step.title}
                </span>
              ),
            }))}
            style={{ marginBottom: 50 }}
          />

          {/* Step 1: Chọn dịch vụ */}
          {currentStep === 0 && (
            <>
              <div className="section-title">
                <i className="fas fa-spa" style={{ color: '#8a63d2' }}></i>
                Dịch Vụ Của Chúng Tôi
              </div>
              <p className="section-description">
                Lựa chọn trong số những dịch vụ cao cấp được thiết kế riêng cho bạn
              </p>
              <div className="services-grid">
                {services.map(service => (
                  <ServiceCard 
                    key={service.id}
                    service={service}
                    selected={selectedService?.id === service.id}
                    onClick={handleServiceSelect}
                  />
                ))}
              </div>
            </>
          )}

          {/* Step 2: Chọn Stylist */}
          {currentStep === 1 && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 }}>
                <Button 
                  onClick={() => setCurrentStep(0)}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 20px' }}
                >
                  <i className="fas fa-arrow-left"></i>
                  Quay lại chọn dịch vụ
                </Button>
                <Tag color="blue" style={{ padding: '8px 16px', fontSize: 14 }}>
                  <i className="fas fa-check-circle" style={{ marginRight: 6 }}></i>
                  Đã chọn: <strong>{selectedService?.name}</strong>
                </Tag>
              </div>
              
              <div className="section-title">
                <i className="fas fa-user-tie" style={{ color: '#8a63d2' }}></i>
                Đội Ngũ Stylist
              </div>
              <p className="section-description">
                Lựa chọn chuyên viên phù hợp nhất với yêu cầu của bạn
              </p>
              
              <div className="stylists-grid">
                {stylists.map(stylist => (
                  <StylistCard 
                    key={stylist.id}
                    stylist={stylist}
                    selected={selectedStylist?.id === stylist.id}
                    onClick={handleStylistSelect}
                  />
                ))}
              </div>

              {selectedStylist && (
                <div style={{ textAlign: 'center', marginTop: 30 }}>
                  <Button 
                    type="primary" 
                    size="large"
                    onClick={() => setCurrentStep(2)}
                    style={{
                      height: 50,
                      padding: '0 40px',
                      borderRadius: 25,
                    }}
                  >
                    Tiếp tục chọn thời gian
                    <i className="fas fa-arrow-right" style={{ marginLeft: 10 }}></i>
                  </Button>
                </div>
              )}
            </>
          )}

          {/* Step 3: Chọn thời gian và điền thông tin */}
          {currentStep === 2 && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30, flexWrap: 'wrap', gap: 10 }}>
                <Button 
                  onClick={() => setCurrentStep(1)}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 20px' }}
                >
                  <i className="fas fa-arrow-left"></i>
                  Quay lại chọn stylist
                </Button>
                <div>
                  <Tag color="blue" style={{ padding: '8px 16px', fontSize: 14, marginRight: 8 }}>
                    {selectedService?.icon} {selectedService?.name}
                  </Tag>
                  <Tag color="purple" style={{ padding: '8px 16px', fontSize: 14 }}>
                    <i className="fas fa-user" style={{ marginRight: 6 }}></i>
                    {selectedStylist?.name}
                  </Tag>
                </div>
              </div>

              <div className="section-title">
                <i className="fas fa-calendar-check" style={{ color: '#8a63d2' }}></i>
                Chọn Thời Gian & Thông Tin
              </div>
              <p className="section-description">
                Chọn ngày giờ phù hợp và điền thông tin để hoàn tất đặt lịch
              </p>

              <div className="booking-form-section">
                <Row gutter={[40, 24]}>
                  <Col xs={24} md={12}>
                    <h4 style={{ marginBottom: 20 }}>
                      <i className="fas fa-clock" style={{ marginRight: 8, color: '#8a63d2' }}></i>
                      Chọn ngày và giờ
                    </h4>
                    
                    <DatePicker
                      size="large"
                      style={{ width: '100%', marginBottom: 20 }}
                      placeholder="Chọn ngày"
                      format="DD/MM/YYYY"
                      disabledDate={(current) => current && current < dayjs().startOf('day')}
                      onChange={(date) => {
                        setBookingDate(date);
                        setBookingTime(null);
                      }}
                      value={bookingDate}
                    />

                    {bookingDate && (
                      <>
                        <p style={{ marginBottom: 10, color: '#6b7280' }}>Chọn khung giờ:</p>
                        {loadingSlots ? (
                          <div style={{ textAlign: 'center', padding: 40 }}>
                            <Spin />
                          </div>
                        ) : (
                          <div className="time-slots-grid">
                            {timeSlots.map((slot) => (
                              <div
                                key={slot.time}
                                className={`time-slot ${bookingTime === slot.time ? 'selected' : ''} ${!slot.available ? 'disabled' : ''}`}
                                onClick={() => slot.available && setBookingTime(slot.time)}
                              >
                                {slot.time}
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </Col>

                  <Col xs={24} md={12}>
                    <h4 style={{ marginBottom: 20 }}>
                      <i className="fas fa-user-edit" style={{ marginRight: 8, color: '#8a63d2' }}></i>
                      Thông tin khách hàng
                    </h4>
                    
                    <Form
                      form={form}
                      layout="vertical"
                      onFinish={handleBooking}
                    >
                      <Form.Item
                        name="name"
                        label="Họ và tên"
                        rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
                      >
                        <Input 
                          size="large" 
                          placeholder="Nhập họ và tên"
                          prefix={<i className="fas fa-user" style={{ color: '#9ca3af' }}></i>}
                        />
                      </Form.Item>

                      <Form.Item
                        name="phone"
                        label="Số điện thoại"
                        rules={[
                          { required: true, message: 'Vui lòng nhập số điện thoại' },
                          { pattern: /^[0-9]{10,11}$/, message: 'Số điện thoại không hợp lệ' },
                        ]}
                      >
                        <Input 
                          size="large" 
                          placeholder="Nhập số điện thoại"
                          prefix={<i className="fas fa-phone" style={{ color: '#9ca3af' }}></i>}
                        />
                      </Form.Item>

                      <Form.Item
                        name="email"
                        label="Email (không bắt buộc)"
                        rules={[{ type: 'email', message: 'Email không hợp lệ' }]}
                      >
                        <Input 
                          size="large" 
                          placeholder="Nhập email"
                          prefix={<i className="fas fa-envelope" style={{ color: '#9ca3af' }}></i>}
                        />
                      </Form.Item>

                      <Form.Item
                        name="note"
                        label="Ghi chú"
                      >
                        <TextArea 
                          rows={3} 
                          placeholder="Yêu cầu đặc biệt (nếu có)"
                        />
                      </Form.Item>

                      <Form.Item>
                        <Button
                          type="primary"
                          htmlType="submit"
                          size="large"
                          loading={loading}
                          disabled={!bookingDate || !bookingTime}
                          block
                          style={{
                            height: 50,
                            borderRadius: 25,
                            fontSize: 16,
                          }}
                        >
                          <i className="fas fa-calendar-check" style={{ marginRight: 10 }}></i>
                          Xác Nhận Đặt Lịch
                        </Button>
                      </Form.Item>
                    </Form>
                  </Col>
                </Row>
              </div>
            </>
          )}
        </div>

        {/* Features Section */}
        <section className="features-section">
          <div className="section-title" style={{ justifyContent: 'center', marginBottom: 50 }}>
            <i className="fas fa-crown" style={{ color: '#8a63d2' }}></i>
            Tại Sao Chọn Hetahira?
          </div>
          
          <div className="features-grid">
            <Card className="feature-card" bordered={false}>
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                <i className="fas fa-medal"></i>
              </div>
              <h3 className="feature-title">Đội Ngũ Chuyên Nghiệp</h3>
              <p className="feature-description">
                Hơn 20 stylist được đào tạo bài bản tại Nhật Bản và Hàn Quốc
              </p>
            </Card>

            <Card className="feature-card" bordered={false}>
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                <i className="fas fa-leaf"></i>
              </div>
              <h3 className="feature-title">Sản Phẩm Organic</h3>
              <p className="feature-description">
                100% sản phẩm hữu cơ, không hóa chất độc hại, an toàn tuyệt đối
              </p>
            </Card>

            <Card className="feature-card" bordered={false}>
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                <i className="fas fa-bolt"></i>
              </div>
              <h3 className="feature-title">Công Nghệ Hiện Đại</h3>
              <p className="feature-description">
                Máy móc nhập khẩu, công nghệ tân tiến nhất từ châu Âu và Nhật Bản
              </p>
            </Card>

            <Card className="feature-card" bordered={false}>
              <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                <i className="fas fa-heart"></i>
              </div>
              <h3 className="feature-title">Cam Kết 100%</h3>
              <p className="feature-description">
                Hoàn tiền nếu không hài lòng, bảo hành dịch vụ lên đến 30 ngày
              </p>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
