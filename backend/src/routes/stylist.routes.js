const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const stylistController = require('../controllers/stylist.controller');
const { authenticate, requireAdmin } = require('../middlewares/auth');
const validate = require('../middlewares/validate');

// Validation rules
const stylistValidation = [
  body('name')
    .trim()
    .isLength({ min: 2 })
    .withMessage('Tên stylist phải có ít nhất 2 ký tự'),
  body('level')
    .trim()
    .notEmpty()
    .withMessage('Cấp bậc không được để trống'),
  body('experience')
    .trim()
    .notEmpty()
    .withMessage('Kinh nghiệm không được để trống'),
];

// Public routes
router.get('/', stylistController.getStylists);
router.get('/:id', stylistController.getStylistById);
router.get('/:id/availability', stylistController.getStylistAvailability);

// Admin routes
router.post('/', authenticate, requireAdmin, stylistValidation, validate, stylistController.createStylist);
router.put('/:id', authenticate, requireAdmin, stylistController.updateStylist);
router.put('/:id/schedule', authenticate, requireAdmin, stylistController.updateStylistSchedule);
router.delete('/:id', authenticate, requireAdmin, stylistController.deleteStylist);

module.exports = router;
