const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const serviceController = require('../controllers/service.controller');
const { authenticate, requireAdmin } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

// Validation rules
const serviceValidation = [
  body('name')
    .trim()
    .isLength({ min: 2 })
    .withMessage('Tên dịch vụ phải có ít nhất 2 ký tự'),
  body('description')
    .trim()
    .isLength({ min: 10 })
    .withMessage('Mô tả phải có ít nhất 10 ký tự'),
  body('price')
    .isInt({ min: 0 })
    .withMessage('Giá phải là số dương'),
  body('duration')
    .isInt({ min: 1 })
    .withMessage('Thời gian phải là số dương (phút)'),
  body('icon')
    .notEmpty()
    .withMessage('Icon không được để trống'),
  body('color')
    .matches(/^#[0-9a-fA-F]{6}$/)
    .withMessage('Màu phải theo định dạng HEX (#RRGGBB)'),
];

// Public routes
router.get('/', serviceController.getServices);
router.get('/:id', serviceController.getServiceById);

// Admin routes
router.post('/', authenticate, requireAdmin, serviceValidation, validate, serviceController.createService);
router.put('/:id', authenticate, requireAdmin, serviceController.updateService);
router.delete('/:id', authenticate, requireAdmin, serviceController.deleteService);

module.exports = router;
