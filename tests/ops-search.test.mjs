import test from 'node:test';
import assert from 'node:assert/strict';
import * as ops from '../ops/ops.js';

test('finder refreshes a loaded row and keeps the current page and cursor', () => {
  const first = { id: 'first' };
  const record = { id: 'second', title: 'Updated' };
  const page = ops.selectRecord([first, { id: 'second' }], 'next', record);
  assert.deepEqual(page, { items: [first, record], selected: 1, nextCursor: 'next', hasMore: true });
});

test('finder opens a missing record alone without a stale page cursor', () => {
  const record = { id: 'missing' };
  assert.deepEqual(ops.selectRecord([{ id: 'first' }], 'next', record),
    { items: [record], selected: 0, nextCursor: null, hasMore: false });
});

test('queue paging keeps filters and safely encodes reserved characters', () => {
  const path = ops.queuePath({ q: ' A&B ', source: 'News + Media', sort: 'oldest' }, 'next');
  assert.equal(path, '/queue?sort=oldest&q=A%26B&source=News+%2B+Media&cursor=next');
  assert.equal(ops.queuePath({ q: '  ', source: '' }), '/queue?sort=newest');
});
