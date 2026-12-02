import {execFileSync} from 'node:child_process';
import {Logger} from '../utils/logger';

/** `startedAt` (epoch ms) tells a process apart from a later one reusing its PID. */
export type ProcessRef = {pid: number; startedAt: number};

/** Finds every descendant of `rootPid` in `ps -axo pid=,ppid=,lstart=` output. */
export function findDescendants(
  processTable: string,
  rootPid: number
): ProcessRef[] {
  const children = new Map<number, ProcessRef[]>();
  for (const line of processTable.split('\n')) {
    const match = /^\s*(\d+)\s+(\d+)\s+(\S.*)$/.exec(line);
    const startedAt = match ? Date.parse(match[3]) : NaN;
    if (!match || Number.isNaN(startedAt)) {
      continue;
    }
    const parent = Number(match[2]);
    const siblings = children.get(parent) ?? [];
    siblings.push({pid: Number(match[1]), startedAt});
    children.set(parent, siblings);
  }

  const found = new Map<number, ProcessRef>();
  const queue = [rootPid];
  for (const parent of queue) {
    for (const child of children.get(parent) ?? []) {
      if (child.pid !== rootPid && !found.has(child.pid)) {
        found.set(child.pid, child);
        queue.push(child.pid);
      }
    }
  }
  return [...found.values()];
}

/**
 * Lists the descendants of a process. Synchronous on purpose: it has to run
 * before the shell is killed (its children are reparented then) and must still
 * finish while the extension host is shutting down.
 *
 * shortcut: processes already reparented (daemons, `(cmd &)`) are not found,
 * upgrade to matching the controlling TTY if those must be killed too.
 */
export function listDescendants(rootPid: number): ProcessRef[] {
  try {
    const table = execFileSync('ps', ['-axo', 'pid=,ppid=,lstart='], {
      encoding: 'utf8',
      env: {...process.env, LC_ALL: 'C'},
      maxBuffer: 16 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 1000,
    });
    return findDescendants(table, rootPid);
  } catch (error) {
    Logger.warn('Failed to list the descendants of a shell', error);
    return [];
  }
}

/** Returns the processes that are still running. */
export function filterAlive(targets: ProcessRef[]): ProcessRef[] {
  // PID 0 is the root of every process on macOS and Linux.
  const current = new Map(
    listDescendants(0).map(({pid, startedAt}) => [pid, startedAt])
  );
  return targets.filter(({pid, startedAt}) => {
    const now = current.get(pid);
    // Linux derives lstart from the uptime, so it can shift by a second.
    return now !== undefined && Math.abs(now - startedAt) <= 1000;
  });
}
