const prisma = require('../config/database');
const dayjs = require('dayjs');

// Lấy danh sách booking
const getBookings = async (req, res, next) => {
  try {
    const { status, stylistId, date, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {};

    // Filter by user role
    if (req.user?.role === 'CUSTOMER') {
      where.userId = req.user.id;
    }

    // Filter by status
    if (status) {
      where.status = status;
    }

    // Filter by stylist
    if (stylistId) {
      where.stylistId = parseInt(stylistId);
    }

    // Filter by date
    if (date) {
      const selectedDate = dayjs(date);
      where.bookingDate = {
        gte: selectedDate.startOf('day').toDate(),
        lt: selectedDate.endOf('day').toDate(),
      };
    }

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: {
          service: true,
          stylist: {
            select: {
              id: true,
              name: true,
              level: true,
              avatar: true,
            },
          },
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
            },
          },
        },
        orderBy: [
          { bookingDate: 'desc' },
          { bookingTime: 'desc' },
        ],
        skip,
        take: parseInt(limit),
      }),
      prisma.booking.count({ where }),
    ]);

    res.json({
      success: true,
      data: bookings,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Lấy chi tiết booking
const getBookingById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findUnique({
      where: { id: parseInt(id) },
      include: {
        service: true,
        stylist: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch đặt',
      });
    }

    // Check permission
    if (req.user?.role === 'CUSTOMER' && booking.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền xem lịch đặt này',
      });
    }

    res.json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// Tạo booking mới
const createBooking = async (req, res, next) => {
  try {
    const {
      serviceId,
      stylistId,
      customerName,
      customerPhone,
      customerEmail,
      bookingDate,
      bookingTime,
      note,
    } = req.body;

    // Validate service
    const service = await prisma.service.findUnique({
      where: { id: parseInt(serviceId) },
    });

    if (!service || !service.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Dịch vụ không khả dụng',
      });
    }

    // Validate stylist
    const stylist = await prisma.stylist.findUnique({
      where: { id: parseInt(stylistId) },
      include: { schedules: true },
    });

    if (!stylist || !stylist.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Stylist không khả dụng',
      });
    }

    // Check if slot is available
    const selectedDate = dayjs(bookingDate);
    const dayOfWeek = selectedDate.day();

    const schedule = stylist.schedules.find((s) => s.dayOfWeek === dayOfWeek);

    if (!schedule || !schedule.isWorking) {
      return res.status(400).json({
        success: false,
        message: 'Stylist không làm việc vào ngày này',
      });
    }

    // Check time is within working hours
    const bookingTimeObj = dayjs(`${bookingDate} ${bookingTime}`);
    const startTime = dayjs(`${bookingDate} ${schedule.startTime}`);
    const endTime = dayjs(`${bookingDate} ${schedule.endTime}`);

    if (bookingTimeObj.isBefore(startTime) || bookingTimeObj.isAfter(endTime)) {
      return res.status(400).json({
        success: false,
        message: 'Thời gian đặt lịch ngoài giờ làm việc',
      });
    }

    // Check for existing bookings at this time
    const existingBooking = await prisma.booking.findFirst({
      where: {
        stylistId: parseInt(stylistId),
        bookingDate: {
          gte: selectedDate.startOf('day').toDate(),
          lt: selectedDate.endOf('day').toDate(),
        },
        bookingTime,
        status: { notIn: ['CANCELLED'] },
      },
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'Khung giờ này đã được đặt, vui lòng chọn giờ khác',
      });
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId: req.user?.id || null,
        serviceId: parseInt(serviceId),
        stylistId: parseInt(stylistId),
        customerName,
        customerPhone,
        customerEmail,
        bookingDate: selectedDate.toDate(),
        bookingTime,
        note,
        totalPrice: service.price,
        status: 'PENDING',
      },
      include: {
        service: true,
        stylist: {
          select: {
            id: true,
            name: true,
            level: true,
            phone: true,
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      message: 'Đặt lịch thành công! Chúng tôi sẽ liên hệ xác nhận trong 15 phút.',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// Cập nhật trạng thái booking (Admin/Staff)
const updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['PENDING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Trạng thái không hợp lệ',
      });
    }

    const booking = await prisma.booking.update({
      where: { id: parseInt(id) },
      data: { status },
      include: {
        service: true,
        stylist: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    res.json({
      success: true,
      message: 'Cập nhật trạng thái thành công',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// Cập nhật booking
const updateBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { bookingDate, bookingTime, note } = req.body;

    const booking = await prisma.booking.findUnique({
      where: { id: parseInt(id) },
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch đặt',
      });
    }

    // Only allow update for PENDING bookings
    if (booking.status !== 'PENDING') {
      return res.status(400).json({
        success: false,
        message: 'Chỉ có thể cập nhật lịch đặt đang chờ xác nhận',
      });
    }

    const updatedBooking = await prisma.booking.update({
      where: { id: parseInt(id) },
      data: {
        ...(bookingDate && { bookingDate: dayjs(bookingDate).toDate() }),
        ...(bookingTime && { bookingTime }),
        ...(note !== undefined && { note }),
      },
      include: {
        service: true,
        stylist: true,
      },
    });

    res.json({
      success: true,
      message: 'Cập nhật lịch đặt thành công',
      data: updatedBooking,
    });
  } catch (error) {
    next(error);
  }
};

// Hủy booking
const cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findUnique({
      where: { id: parseInt(id) },
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch đặt',
      });
    }

    // Check permission
    if (req.user?.role === 'CUSTOMER' && booking.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền hủy lịch đặt này',
      });
    }

    // Only allow cancel for PENDING or CONFIRMED bookings
    if (!['PENDING', 'CONFIRMED'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: 'Không thể hủy lịch đặt ở trạng thái này',
      });
    }

    await prisma.booking.update({
      where: { id: parseInt(id) },
      data: { status: 'CANCELLED' },
    });

    res.json({
      success: true,
      message: 'Hủy lịch đặt thành công',
    });
  } catch (error) {
    next(error);
  }
};

// Thống kê booking (Admin)
const getBookingStats = async (req, res, next) => {
  try {
    const today = dayjs().startOf('day');
    const thisMonth = dayjs().startOf('month');

    const [
      totalBookings,
      todayBookings,
      monthBookings,
      pendingBookings,
      completedBookings,
      cancelledBookings,
      monthRevenue,
    ] = await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({
        where: {
          bookingDate: {
            gte: today.toDate(),
            lt: today.add(1, 'day').toDate(),
          },
        },
      }),
      prisma.booking.count({
        where: {
          bookingDate: {
            gte: thisMonth.toDate(),
          },
        },
      }),
      prisma.booking.count({ where: { status: 'PENDING' } }),
      prisma.booking.count({ where: { status: 'COMPLETED' } }),
      prisma.booking.count({ where: { status: 'CANCELLED' } }),
      prisma.booking.aggregate({
        where: {
          status: 'COMPLETED',
          bookingDate: {
            gte: thisMonth.toDate(),
          },
        },
        _sum: {
          totalPrice: true,
        },
      }),
    ]);

    res.json({
      success: true,
      data: {
        total: totalBookings,
        today: todayBookings,
        thisMonth: monthBookings,
        pending: pendingBookings,
        completed: completedBookings,
        cancelled: cancelledBookings,
        monthRevenue: monthRevenue._sum.totalPrice || 0,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBookings,
  getBookingById,
  createBooking,
  updateBookingStatus,
  updateBooking,
  cancelBooking,
  getBookingStats,
};
