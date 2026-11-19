import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';

const nextConfig: NextConfig = {
  turbopack: {
    // The Bun lockfile lives at the monorepo root.
    root: fileURLToPath(new URL('../..', import.meta.url)),
  },
};

export default nextConfig;
