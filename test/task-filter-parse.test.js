const test = require('node:test');
const assert = require('node:assert/strict');
const { parseTaskFilter } = require('../src/utils/task-filter');

test('parseTaskFilter: không có tham số trả về bộ lọc mặc định (tiêu chí 19)', () => {
  assert.deepStrictEqual(parseTaskFilter(new URLSearchParams('')), {
    filter: { q: '', done: null, assigneeId: null, dueFrom: null, dueTo: null },
  });
});

test('parseTaskFilter: đọc đúng các tham số hợp lệ và q rỗng (tiêu chí 6, 19)', () => {
  assert.deepStrictEqual(parseTaskFilter(new URLSearchParams('q=&done=false')), {
    filter: { q: '', done: false, assigneeId: null, dueFrom: null, dueTo: null },
  });
  assert.deepStrictEqual(
    parseTaskFilter(
      new URLSearchParams('q=bao cao&assignee_id=3&done=true&due_from=2026-12-10&due_to=2026-12-14')
    ),
    {
      filter: {
        q: 'bao cao',
        done: true,
        assigneeId: 3,
        dueFrom: '2026-12-10',
        dueTo: '2026-12-14',
      },
    }
  );
});

test('parseTaskFilter: từ chối assignee_id sai dạng (tiêu chí 14)', () => {
  assert.ok(parseTaskFilter(new URLSearchParams('assignee_id=abc')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('assignee_id=0')).error);
});

test('parseTaskFilter: từ chối ngày không có thật ở due_from hoặc due_to (tiêu chí 15)', () => {
  assert.ok(parseTaskFilter(new URLSearchParams('due_from=2026-02-30')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('due_to=2026-02-30')).error);
});

test('parseTaskFilter: từ chối khoảng hạn ngược due_from sau due_to (tiêu chí 16)', () => {
  assert.ok(parseTaskFilter(new URLSearchParams('due_from=2026-12-14&due_to=2026-12-10')).error);
});

test('parseTaskFilter: từ chối tham số lọc rỗng khác q (tiêu chí 17)', () => {
  assert.ok(parseTaskFilter(new URLSearchParams('assignee_id=')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('due_from=')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('due_to=')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('done=')).error);
});

test('parseTaskFilter: từ chối tham số không hỗ trợ kể cả khi đi cùng tham số đúng (tiêu chí 18)', () => {
  assert.ok(parseTaskFilter(new URLSearchParams('assignee=3')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('q=x&assignee=3')).error);
});

test('parseTaskFilter: từ chối done không phải true hoặc false (tiêu chí 19)', () => {
  assert.ok(parseTaskFilter(new URLSearchParams('done=maybe')).error);
});
