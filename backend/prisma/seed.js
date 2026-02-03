const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Bắt đầu seed database...');

  // Clear existing data
  await prisma.booking.deleteMany();
  await prisma.stylistSchedule.deleteMany();
  await prisma.review.deleteMany();
  await prisma.service.deleteMany();
  await prisma.stylist.deleteMany();
  await prisma.user.deleteMany();
  await prisma.setting.deleteMany();

  // Create Admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@hetahira.vn',
      phone: '0901234567',
      password: hashedPassword,
      name: 'Admin Hetahira',
      role: 'ADMIN',
    },
  });
  console.log('✅ Đã tạo Admin user');

  // Create test customer
  const customerPassword = await bcrypt.hash('customer123', 10);
  const customer = await prisma.user.create({
    data: {
      email: 'customer@test.com',
      phone: '0912345678',
      password: customerPassword,
      name: 'Nguyễn Văn Test',
      role: 'CUSTOMER',
    },
  });
  console.log('✅ Đã tạo Customer user');

  // Create Services
  const services = await prisma.service.createMany({
    data: [
      {
        name: 'Cắt Tóc Nam Cao Cấp',
        description: 'Tư vấn và cắt tóc chuyên nghiệp với công nghệ hiện đại, phù hợp với khuôn mặt và phong cách cá nhân',
        price: 200000,
        duration: 45,
        icon: '✂️',
        badge: 'Phổ biến',
        color: '#667eea',
      },
      {
        name: 'Uốn Tóc Premium',
        description: 'Công nghệ uốn Nhật Bản không hóa chất, giữ nếp tự nhiên và bảo vệ tóc tối ưu',
        price: 1200000,
        duration: 150,
        icon: '🌀',
        badge: 'Cao cấp',
        color: '#9f7aea',
      },
      {
        name: 'Nhuộm Tóc Thời Trang',
        description: 'Màu nhuộm đa dạng từ Ombre, Balayage đến Lived-in Color với công nghệ châu Âu',
        price: 800000,
        duration: 90,
        icon: '🎨',
        badge: 'Hot',
        color: '#ed8936',
      },
      {
        name: 'Gội Đầu Spa',
        description: 'Thư giãn với liệu trình gội đầu spa 5 bước, massage cổ vai gáy chuyên sâu',
        price: 250000,
        duration: 40,
        icon: '💆',
        badge: 'Thư giãn',
        color: '#38b2ac',
      },
      {
        name: 'Phục Hồi Tóc Nano',
        description: 'Liệu trình phục hồi tóc hư tổn với Keratin và Protein tái tạo cấu trúc tóc',
        price: 950000,
        duration: 90,
        icon: '✨',
        badge: 'Đặc biệt',
        color: '#f56565',
      },
      {
        name: 'Combo VIP',
        description: 'Gói trải nghiệm đầy đủ: Cắt + Gội + Nhuộm/Uốn + Chăm sóc sâu',
        price: 1800000,
        duration: 180,
        icon: '👑',
        badge: 'VIP',
        color: '#d53f8c',
      },
    ],
  });
  console.log('✅ Đã tạo 6 Services');

  // Create Stylists
  const stylist1 = await prisma.stylist.create({
    data: {
      name: 'Nguyễn Văn Tùng',
      level: 'Master Stylist',
      rating: 5.0,
      experience: '12 năm',
      specialties: ['Tóc nam', 'Uốn cao cấp'],
      avatar: 'T',
      availability: 'high',
      bio: 'Với 12 năm kinh nghiệm, anh Tùng là một trong những Master Stylist hàng đầu tại Việt Nam.',
      phone: '0901111111',
    },
  });

  const stylist2 = await prisma.stylist.create({
    data: {
      name: 'Trần Minh Anh',
      level: 'Senior Stylist',
      rating: 4.9,
      experience: '8 năm',
      specialties: ['Nhuộm màu', 'Tóc nữ'],
      avatar: 'A',
      availability: 'medium',
      bio: 'Chuyên gia về nhuộm màu và tạo kiểu tóc nữ với phong cách hiện đại.',
      phone: '0902222222',
    },
  });

  const stylist3 = await prisma.stylist.create({
    data: {
      name: 'Lê Hoàng Long',
      level: 'Creative Director',
      rating: 5.0,
      experience: '15 năm',
      specialties: ['Tạo mẫu', 'Tóc cưới'],
      avatar: 'L',
      availability: 'low',
      bio: 'Giám đốc sáng tạo với nhiều giải thưởng về tạo mẫu tóc quốc tế.',
      phone: '0903333333',
    },
  });

  const stylist4 = await prisma.stylist.create({
    data: {
      name: 'Phạm Thu Hà',
      level: 'Senior Stylist',
      rating: 4.8,
      experience: '6 năm',
      specialties: ['Phục hồi', 'Chăm sóc'],
      avatar: 'H',
      availability: 'high',
      bio: 'Chuyên gia phục hồi tóc hư tổn với các liệu trình chăm sóc cao cấp.',
      phone: '0904444444',
    },
  });
  console.log('✅ Đã tạo 4 Stylists');

  // Create Stylist Schedules
  const stylists = [stylist1, stylist2, stylist3, stylist4];
  for (const stylist of stylists) {
    // Thứ 2 - Thứ 6: 9:00 - 21:00
    for (let day = 1; day <= 5; day++) {
      await prisma.stylistSchedule.create({
        data: {
          stylistId: stylist.id,
          dayOfWeek: day,
          startTime: '09:00',
          endTime: '21:00',
          isWorking: true,
        },
      });
    }
    // Thứ 7 - Chủ nhật: 8:00 - 22:00
    for (let day of [6, 0]) {
      await prisma.stylistSchedule.create({
        data: {
          stylistId: stylist.id,
          dayOfWeek: day,
          startTime: '08:00',
          endTime: '22:00',
          isWorking: true,
        },
      });
    }
  }
  console.log('✅ Đã tạo lịch làm việc cho Stylists');

  // Create Settings
  await prisma.setting.createMany({
    data: [
      {
        key: 'salon_name',
        value: 'Hetahira Hair Salon',
        description: 'Tên salon',
      },
      {
        key: 'salon_address',
        value: '123 Nguyễn Huệ, Q.1, TP.HCM',
        description: 'Địa chỉ salon',
      },
      {
        key: 'salon_phone',
        value: '1900 1234',
        description: 'Số điện thoại',
      },
      {
        key: 'salon_email',
        value: 'info@hetahira.vn',
        description: 'Email liên hệ',
      },
      {
        key: 'booking_slot_duration',
        value: '30',
        description: 'Thời gian mỗi slot đặt lịch (phút)',
      },
    ],
  });
  console.log('✅ Đã tạo Settings');

  console.log('');
  console.log('🎉 Seed database thành công!');
  console.log('');
  console.log('📝 Thông tin đăng nhập:');
  console.log('   Admin: admin@hetahira.vn / admin123');
  console.log('   Customer: customer@test.com / customer123');
}

main()
  .catch((e) => {
    console.error('❌ Lỗi seed database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
