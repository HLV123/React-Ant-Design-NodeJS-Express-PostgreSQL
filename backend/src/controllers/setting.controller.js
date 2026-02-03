const prisma = require('../config/database');

// Lấy tất cả settings
const getSettings = async (req, res, next) => {
  try {
    const settings = await prisma.setting.findMany();

    // Convert to key-value object
    const settingsObj = {};
    settings.forEach((s) => {
      settingsObj[s.key] = s.value;
    });

    res.json({
      success: true,
      data: settingsObj,
    });
  } catch (error) {
    next(error);
  }
};

// Lấy setting theo key
const getSettingByKey = async (req, res, next) => {
  try {
    const { key } = req.params;

    const setting = await prisma.setting.findUnique({
      where: { key },
    });

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy cài đặt',
      });
    }

    res.json({
      success: true,
      data: setting,
    });
  } catch (error) {
    next(error);
  }
};

// Cập nhật setting (Admin)
const updateSetting = async (req, res, next) => {
  try {
    const { key } = req.params;
    const { value, description } = req.body;

    const setting = await prisma.setting.upsert({
      where: { key },
      update: {
        value,
        ...(description && { description }),
      },
      create: {
        key,
        value,
        description,
      },
    });

    res.json({
      success: true,
      message: 'Cập nhật cài đặt thành công',
      data: setting,
    });
  } catch (error) {
    next(error);
  }
};

// Cập nhật nhiều settings (Admin)
const updateSettings = async (req, res, next) => {
  try {
    const { settings } = req.body;

    const updates = await Promise.all(
      Object.entries(settings).map(([key, value]) =>
        prisma.setting.upsert({
          where: { key },
          update: { value: String(value) },
          create: { key, value: String(value) },
        })
      )
    );

    res.json({
      success: true,
      message: 'Cập nhật cài đặt thành công',
      data: updates,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSettings,
  getSettingByKey,
  updateSetting,
  updateSettings,
};
