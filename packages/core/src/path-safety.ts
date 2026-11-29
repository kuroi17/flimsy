import path from 'node:path';

/**
 * Resolves a target source file path and enforces that it stays strictly inside
 * `rootDir` when `rootDir` is provided (or when `filePath` is relative).
 * Prevents path traversal (`../`) from reading or modifying files outside the project.
 */
export function resolveSafeProjectPath(filePath: string, rootDir?: string): string {
  if (!filePath || typeof filePath !== 'string') {
    throw new Error('Invalid file path');
  }

  if (rootDir) {
    const resolvedRoot = path.resolve(rootDir);
    const resolvedTarget = path.isAbsolute(filePath)
      ? path.resolve(filePath)
      : path.resolve(resolvedRoot, filePath);
    const rel = path.relative(resolvedRoot, resolvedTarget);
    if (rel.startsWith('..') || path.isAbsolute(rel)) {
      throw new Error(`Access denied: "${filePath}" escapes the project root directory.`);
    }
    return resolvedTarget;
  }

  if (path.isAbsolute(filePath)) {
    return path.resolve(filePath);
  }

  const cwd = path.resolve(process.cwd());
  const resolvedTarget = path.resolve(cwd, filePath);
  const rel = path.relative(cwd, resolvedTarget);
  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error(`Access denied: "${filePath}" escapes the workspace directory.`);
  }
  return resolvedTarget;
}
