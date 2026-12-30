// Chuẩn hóa chuỗi để tìm kiếm không phân biệt hoa thường, dấu và khoảng trắng thừa.
const { cleanTitle } = require('./input');

// Bỏ khoảng trắng thừa, chữ thường, bỏ dấu, đ thành d; rỗng hay không phải chuỗi -> "".
function foldText(text) {
  const cleaned = cleanTitle(text);
  if (cleaned === null) return '';
  return cleaned
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}

module.exports = { foldText };
