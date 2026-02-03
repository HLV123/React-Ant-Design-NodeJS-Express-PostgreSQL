const prisma = require('../config/database');
const dayjs = require('dayjs');

// Lấy danh sách stylist
const getStylists = async (req, res, next) => {
  try {
    const { active } = req.query;

    const stylists = await prisma.stylist.findMany({
      where: {
        ...(active !== undefined && { isActive: active === 'true' }),
      },
      include: {
        schedules: true,
        _count: {
          select: { bookings: true },
        },
      },
      orderBy: { rating: 'desc' },
    });

    res.json({
      success: true,
      data: stylists,
      total: stylists.length,
    });
  } catch (error) {
    next(error);
  }
};

// Lấy chi tiết stylist
const getStylistById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const stylist = await prisma.stylist.findUnique({
      where: { id: parseInt(id) },
      include: {
        schedules: true,
        _count: {
          select: { bookings: true },
        },
      },
    });

    if (!stylist) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy stylist',
      });
    }

    res.json({
      success: true,
      data: stylist,
    });
  } catch (error) {
    next(error);
  }
};

// Lấy lịch trống của stylist theo ngày
const getStylistAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { date, serviceId } = req.query;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng chọn ngày',
      });
    }

    const stylist = await prisma.stylist.findUnique({
      where: { id: parseInt(id) },
      include: { schedules: true },
    });

    if (!stylist || !stylist.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Stylist không khả dụng',
      });
    }

    // Get day of week
    const selectedDate = dayjs(date);
    const dayOfWeek = selectedDate.day(); // 0 = Sunday

    // Get schedule for this day
    const schedule = stylist.schedules.find((s) => s.dayOfWeek === dayOfWeek);

    if (!schedule || !schedule.isWorking) {
      return res.json({
        success: true,
        data: {
          date,
          stylist: { id: stylist.id, name: stylist.name },
          isWorking: false,
          slots: [],
        },
      });
    }

    // Get service duration (default 30 min)
    let slotDuration = 30;
    if (serviceId) {
      const service = await prisma.service.findUnique({
        where: { id: parseInt(serviceId) },
      });
      if (service) {
        slotDuration = service.duration;
      }
    }

    // Generate time slots
    const startTime = dayjs(`${date} ${schedule.startTime}`);
    const endTime = dayjs(`${date} ${schedule.endTime}`);
    const slots = [];

    let currentSlot = startTime;
    while (currentSlot.add(slotDuration, 'minute').isBefore(endTime) || 
           currentSlot.add(slotDuration, 'minute').isSame(endTime)) {
      slots.push(currentSlot.format('HH:mm'));
      currentSlot = currentSlot.add(30, 'minute'); // 30 min intervals
    }

    // Get existing bookings for this day
    const existingBookings = await prisma.booking.findMany({
      where: {
        stylistId: parseInt(id),
        bookingDate: {
          gte: selectedDate.startOf('day').toDate(),
          lt: selectedDate.endOf('day').toDate(),
        },
        status: {
          notIn: ['CANCELLED'],
        },
      },
      include: {
        service: true,
      },
    });

    // Mark booked slots
    const bookedSlots = new Set();
    existingBookings.forEach((booking) => {
      const bookingStart = dayjs(`${date} ${booking.bookingTime}`);
      const bookingEnd = bookingStart.add(booking.service.duration, 'minute');
      
      let slot = bookingStart;
      while (slot.isBefore(bookingEnd)) {
        bookedSlots.add(slot.format('HH:mm'));
        slot = slot.add(30, 'minute');
      }
    });

    // Filter available slots
    const availableSlots = slots.map((slot) => ({
      time: slot,
      available: !bookedSlots.has(slot),
    }));

    res.json({
      success: true,
      data: {
        date,
        stylist: { id: stylist.id, name: stylist.name },
        isWorking: true,
        workingHours: {
          start: schedule.startTime,
          end: schedule.endTime,
        },
        slots: availableSlots,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Tạo stylist mới (Admin)
const createStylist = async (req, res, next) => {
  try {
    const { name, level, experience, specialties, avatar, bio, phone } = req.body;

    const stylist = await prisma.stylist.create({
      data: {
        name,
        level,
        experience,
        specialties: specialties || [],
        avatar,
        bio,
        phone,
      },
    });

    // Create default schedule (Mon-Sun 9:00-21:00)
    const scheduleData = [];
    for (let day = 0; day <= 6; day++) {
      scheduleData.push({
        stylistId: stylist.id,
        dayOfWeek: day,
        startTime: day === 0 || day === 6 ? '08:00' : '09:00',
        endTime: day === 0 || day === 6 ? '22:00' : '21:00',
        isWorking: true,
      });
    }

    await prisma.stylistSchedule.createMany({
      data: scheduleData,
    });

    res.status(201).json({
      success: true,
      message: 'Tạo stylist thành công',
      data: stylist,
    });
  } catch (error) {
    next(error);
  }
};

// Cập nhật stylist (Admin)
const updateStylist = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, level, experience, specialties, avatar, bio, phone, availability, isActive } = req.body;

    const stylist = await prisma.stylist.update({
      where: { id: parseInt(id) },
      data: {
        ...(name && { name }),
        ...(level && { level }),
        ...(experience && { experience }),
        ...(specialties && { specialties }),
        ...(avatar && { avatar }),
        ...(bio !== undefined && { bio }),
        ...(phone !== undefined && { phone }),
        ...(availability && { availability }),
        ...(isActive !== undefined && { isActive }),
      },
    });

    res.json({
      success: true,
      message: 'Cập nhật stylist thành công',
      data: stylist,
    });
  } catch (error) {
    next(error);
  }
};

// Cập nhật lịch làm việc của stylist
const updateStylistSchedule = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { schedules } = req.body;

    // Delete existing schedules
    await prisma.stylistSchedule.deleteMany({
      where: { stylistId: parseInt(id) },
    });

    // Create new schedules
    const scheduleData = schedules.map((s) => ({
      stylistId: parseInt(id),
      dayOfWeek: s.dayOfWeek,
      startTime: s.startTime,
      endTime: s.endTime,
      isWorking: s.isWorking,
    }));

    await prisma.stylistSchedule.createMany({
      data: scheduleData,
    });

    res.json({
      success: true,
      message: 'Cập nhật lịch làm việc thành công',
    });
  } catch (error) {
    next(error);
  }
};

// Xóa stylist (Admin)
const deleteStylist = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if stylist has active bookings
    const activeBookings = await prisma.booking.count({
      where: {
        stylistId: parseInt(id),
        status: { in: ['PENDING', 'CONFIRMED'] },
      },
    });

    if (activeBookings > 0) {
      return res.status(400).json({
        success: false,
        message: 'Không thể xóa stylist có lịch đặt đang chờ',
      });
    }

    await prisma.stylist.update({
      where: { id: parseInt(id) },
      data: { isActive: false },
    });

    res.json({
      success: true,
      message: 'Đã ẩn stylist thành công',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStylists,
  getStylistById,
  getStylistAvailability,
  createStylist,
  updateStylist,
  updateStylistSchedule,
  deleteStylist,
};
