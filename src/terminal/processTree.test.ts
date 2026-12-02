import {spawn} from 'node:child_process';
import {describe, expect, it} from 'vitest';
import {filterAlive, findDescendants, listDescendants} from './processTree';

const START = 'Mon Nov 30 08:38:55 2026';

describe('findDescendants', () => {
  it('walks every level and leaves out the root and unrelated processes', () => {
    const table = [
      `  10     1 ${START}    `,
      `  11    10 ${START}`,
      `  12    11 ${START}`,
      `  20     1 ${START}`,
      'not a row',
    ].join('\n');
    expect(findDescendants(table, 10)).toEqual([
      {pid: 11, startedAt: Date.parse(START)},
      {pid: 12, startedAt: Date.parse(START)},
    ]);
  });

  it('ends on a table that contains a cycle', () => {
    const table = `11 10 ${START}\n10 11 ${START}`;
    expect(findDescendants(table, 10).map(({pid}) => pid)).toEqual([11]);
  });
});

describe.skipIf(process.platform === 'win32')('running processes', () => {
  it('finds a real child and rejects a reused PID', () => {
    const child = spawn('sleep', ['30']);
    try {
      const ref = listDescendants(process.pid).find(
        ({pid}) => pid === child.pid
      );
      expect(ref).toBeDefined();
      if (!ref) return;
      expect(filterAlive([ref])).toEqual([ref]);
      expect(
        filterAlive([{...ref, startedAt: ref.startedAt - 60_000}])
      ).toEqual([]);
    } finally {
      child.kill('SIGKILL');
    }
  });
});
