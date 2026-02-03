const dayjs = require('dayjs');

/**
 * Format price to VND string
 * @param {number} price - Price in VND
 * @returns {string} Formatted price
 */
const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};

/**
 * Format duration to readable string
 * @param {number} minutes - Duration in minutes
 * @returns {string} Formatted duration
 */
const formatDuration = (minutes) => {
  if (minutes < 60) {
    return `${minutes} phút`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return `${hours} giờ`;
  }
  return `${hours} giờ ${mins} phút`;
};

/**
 * Generate time slots between start and end time
 * @param {string} startTime - Start time in HH:mm format
 * @param {string} endTime - End time in HH:mm format
 * @param {number} interval - Interval in minutes (default 30)
 * @returns {string[]} Array of time slots
 */
const generateTimeSlots = (startTime, endTime, interval = 30) => {
  const slots = [];
  const start = dayjs(`2000-01-01 ${startTime}`);
  const end = dayjs(`2000-01-01 ${endTime}`);
  
  let current = start;
  while (current.isBefore(end)) {
    slots.push(current.format('HH:mm'));
    current = current.add(interval, 'minute');
  }
  
  return slots;
};

/**
 * Check if a date is in the past
 * @param {Date|string} date - Date to check
 * @returns {boolean}
 */
const isPastDate = (date) => {
  return dayjs(date).isBefore(dayjs(), 'day');
};

/**
 * Get day name in Vietnamese
 * @param {number} dayOfWeek - Day of week (0 = Sunday)
 * @returns {string} Day name
 */
const getDayNameVi = (dayOfWeek) => {
  const days = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
  return days[dayOfWeek];
};

/**
 * Slugify a string
 * @param {string} str - String to slugify
 * @returns {string} Slugified string
 */
const slugify = (str) => {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

module.exports = {
  formatPrice,
  formatDuration,
  generateTimeSlots,
  isPastDate,
  getDayNameVi,
  slugify,
};
