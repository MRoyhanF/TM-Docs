/**
 * formatDate - Fungsi untuk memformat tanggal
 * @param {Date} date - Objek tanggal
 * @returns {string} - Tanggal dalam format DD/MM/YYYY
 */
export const formatDate = (date) => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

/**
 * validateEmail - Fungsi untuk validasi email
 * @param {string} email - String email yang akan divalidasi
 * @returns {boolean} - true jika valid, false jika tidak
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * capitalizeFirstLetter - Fungsi untuk kapitalisasi huruf pertama
 * @param {string} string - String yang akan dikapitalisasi
 * @returns {string} - String dengan huruf pertama kapital
 */
export const capitalizeFirstLetter = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};
