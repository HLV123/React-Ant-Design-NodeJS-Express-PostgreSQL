const prisma = require('../config/database');

// Lấy danh sách dịch vụ
const getServices = async (req, res, next) => {
  try {
    const { active } = req.query;

    const services = await prisma.service.findMany({
      where: {
        ...(active !== undefined && { isActive: active === 'true' }),
      },
      orderBy: { id: 'asc' },
    });

    res.json({
      success: true,
      data: services,
      total: services.length,
    });
  } catch (error) {
    next(error);
  }
};

// Lấy chi tiết dịch vụ
const getServiceById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const service = await prisma.service.findUnique({
      where: { id: parseInt(id) },
      include: {
        _count: {
          select: { bookings: true },
        },
      },
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy dịch vụ',
      });
    }

    res.json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

// Tạo dịch vụ mới (Admin)
const createService = async (req, res, next) => {
  try {
    const { name, description, price, duration, icon, badge, color, imageUrl } = req.body;

    const service = await prisma.service.create({
      data: {
        name,
        description,
        price: parseInt(price),
        duration: parseInt(duration),
        icon,
        badge,
        color,
        imageUrl,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Tạo dịch vụ thành công',
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

// Cập nhật dịch vụ (Admin)
const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, price, duration, icon, badge, color, imageUrl, isActive } = req.body;

    const service = await prisma.service.update({
      where: { id: parseInt(id) },
      data: {
        ...(name && { name }),
        ...(description && { description }),
        ...(price && { price: parseInt(price) }),
        ...(duration && { duration: parseInt(duration) }),
        ...(icon && { icon }),
        ...(badge !== undefined && { badge }),
        ...(color && { color }),
        ...(imageUrl !== undefined && { imageUrl }),
        ...(isActive !== undefined && { isActive }),
      },
    });

    res.json({
      success: true,
      message: 'Cập nhật dịch vụ thành công',
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

// Xóa dịch vụ (Admin)
const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if service has bookings
    const bookingCount = await prisma.booking.count({
      where: { serviceId: parseInt(id) },
    });

    if (bookingCount > 0) {
      // Soft delete - just mark as inactive
      await prisma.service.update({
        where: { id: parseInt(id) },
        data: { isActive: false },
      });

      return res.json({
        success: true,
        message: 'Dịch vụ đã được ẩn (có lịch đặt liên quan)',
      });
    }

    await prisma.service.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: 'Xóa dịch vụ thành công',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
