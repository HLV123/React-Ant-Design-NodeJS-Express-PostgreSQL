const express = require('express');
const router = express.Router();

const settingController = require('../controllers/setting.controller');
const { authenticate, requireAdmin } = require('../middlewares/auth');

// Public routes
router.get('/', settingController.getSettings);
router.get('/:key', settingController.getSettingByKey);

// Admin routes
router.put('/:key', authenticate, requireAdmin, settingController.updateSetting);
router.put('/', authenticate, requireAdmin, settingController.updateSettings);

module.exports = router;
