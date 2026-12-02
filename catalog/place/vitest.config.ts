import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

const root = path.dirname(fileURLToPath(import.meta.url));
const twinfileSrc = path.join(root, '../../packages/twinfile/src');

export default defineConfig({
  resolve: {
    alias: [
      {
        find: '@twinfile/twinfile',
        replacement: path.join(twinfileSrc, 'index.ts'),
      },
    ],
  },
  test: {
    include: ['test/**/*.test.ts'],
  },
});