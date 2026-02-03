const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const bookingController = require('../controllers/booking.controller');
const { authenticate, requireAdmin, requireStaffOrAdmin, optionalAuth } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

// Validation rules
const bookingValidation = [
  body('serviceId')
    .isInt({ min: 1 })
    .withMessage('Vui lòng chọn dịch vụ'),
  body('stylistId')
    .isInt({ min: 1 })
    .withMessage('Vui lòng chọn stylist'),
  body('customerName')
    .trim()
    .isLength({ min: 2 })
    .withMessage('Tên phải có ít nhất 2 ký tự'),
  body('customerPhone')
    .matches(/^[0-9]{10,11}$/)
    .withMessage('Số điện thoại phải có 10-11 số'),
  body('bookingDate')
    .isISO8601()
    .withMessage('Ngày đặt lịch không hợp lệ'),
  body('bookingTime')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Giờ đặt lịch không hợp lệ'),
];

const statusValidation = [
  body('status')
    .isIn(['PENDING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'])
    .withMessage('Trạng thái không hợp lệ'),
];

// Public routes (with optional auth)
router.post('/', optionalAuth, bookingValidation, validate, bookingController.createBooking);

// Authenticated routes
router.get('/', authenticate, bookingController.getBookings);
router.get('/stats', authenticate, requireAdmin, bookingController.getBookingStats);
router.get('/:id', authenticate, bookingController.getBookingById);
router.put('/:id', authenticate, bookingController.updateBooking);
router.delete('/:id', authenticate, bookingController.cancelBooking);

// Admin/Staff routes
router.put('/:id/status', authenticate, requireStaffOrAdmin, statusValidation, validate, bookingController.updateBookingStatus);

module.exports = router;
