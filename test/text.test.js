const test = require('node:test');
const assert = require('node:assert/strict');
const { foldText } = require('../src/utils/text');

test('foldText: không phân biệt hoa thường (tiêu chí 2)', () => {
  assert.equal(foldText('Bao Cao'), 'bao cao');
  assert.equal(foldText('ĐĂNG Nhập'), 'dang nhap');
});

test('foldText: bỏ dấu tiếng Việt (tiêu chí 3)', () => {
  assert.equal(foldText('đăng nhập'), 'dang nhap');
  assert.equal(foldText('Báo cáo tuần'), 'bao cao tuan');
});

test('foldText: đổi chữ đ và Đ thành d (tiêu chí 4)', () => {
  assert.equal(foldText('Đặt phòng họp'), 'dat phong hop');
  assert.equal(foldText('đặt phòng'), 'dat phong');
});

test('foldText: bỏ khoảng trắng thừa ở đầu, cuối và giữa (tiêu chí 5)', () => {
  assert.equal(foldText('  đăng   nhập '), 'dang nhap');
  assert.equal(foldText('  ĐĂNG   Nhập '), 'dang nhap');
});

test('foldText: chuỗi rỗng, chỉ có khoảng trắng hoặc không phải chuỗi trả về rỗng (tiêu chí 6)', () => {
  assert.equal(foldText(''), '');
  assert.equal(foldText('   '), '');
  assert.equal(foldText(undefined), '');
  assert.equal(foldText(null), '');
});
