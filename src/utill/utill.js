/**
 * Mengecek defined atau bukan
 *
 * @param {string | number } value - Nilai yang ingin dicek.
 * @returns {boolean} True jika selain undefined atau kosong, False jika undefined atau kosong
 */

const isDefined = (value) => {
  if (value !== undefined || value.trim() !== '') {
    return true;
  }
  return false;
};

module.exports = {
  isDefined,
};
