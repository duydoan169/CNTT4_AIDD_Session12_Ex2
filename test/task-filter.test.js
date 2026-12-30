const test = require('node:test');
const assert = require('node:assert/strict');
const { filterTasks } = require('../src/utils/task-filter');
const tasks = require('../data/tasks.json');

const DEFAULT_FILTER = {
  q: '',
  done: null,
  assigneeId: null,
  dueFrom: null,
  dueTo: null,
};

function filteredIds(overrides) {
  return filterTasks(tasks, { ...DEFAULT_FILTER, ...overrides }).map((t) => t.id);
}

test('filterTasks: tìm theo một phần tên việc (tiêu chí 1)', () => {
  assert.deepStrictEqual(filteredIds({ q: 'đăng nhập' }), [1, 5]);
});

test('filterTasks: tìm không phân biệt dấu tiếng Việt (tiêu chí 3)', () => {
  assert.deepStrictEqual(filteredIds({ q: 'dang nhap' }), [1, 5]);
});

test('filterTasks: tìm chữ đ gõ thành d (tiêu chí 4)', () => {
  assert.deepStrictEqual(filteredIds({ q: 'dat phong' }), [4]);
});

test('filterTasks: ô tìm rỗng trả đủ danh sách theo thứ tự gốc (tiêu chí 6)', () => {
  assert.deepStrictEqual(filteredIds({ q: '' }), [1, 2, 3, 4, 5, 6]);
  assert.deepStrictEqual(filteredIds({ q: '   ' }), [1, 2, 3, 4, 5, 6]);
});

test('filterTasks: không có việc nào khớp trả mảng rỗng (tiêu chí 7)', () => {
  assert.deepStrictEqual(filteredIds({ q: 'thanh toán' }), []);
});

test('filterTasks: lọc theo người phụ trách (tiêu chí 8)', () => {
  assert.deepStrictEqual(filteredIds({ assigneeId: 3 }), [1, 5]);
});

test('filterTasks: kết hợp lọc theo người phụ trách và trạng thái done (tiêu chí 9)', () => {
  assert.deepStrictEqual(filteredIds({ assigneeId: 3, done: false }), [5]);
});

test('filterTasks: kết hợp ô tìm, người phụ trách và trạng thái done (tiêu chí 10)', () => {
  assert.deepStrictEqual(filteredIds({ q: 'bao cao', assigneeId: 2, done: false }), [3]);
});

test('filterTasks: lọc theo khoảng hạn tính cả hai đầu và bỏ việc chưa có hạn (tiêu chí 11)', () => {
  assert.deepStrictEqual(
    filteredIds({ dueFrom: '2026-12-10', dueTo: '2026-12-14' }),
    [2, 3, 5]
  );
});

test('filterTasks: lọc chỉ một đầu khoảng hạn bỏ việc chưa có hạn (tiêu chí 12)', () => {
  assert.deepStrictEqual(filteredIds({ dueTo: '2026-12-31' }), [1, 2, 3, 5, 6]);
});

test('filterTasks: lọc theo thành viên không có trong nhóm trả mảng rỗng (tiêu chí 13)', () => {
  assert.deepStrictEqual(filteredIds({ assigneeId: 9 }), []);
});
