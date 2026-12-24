import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',
  // Keep the root-hosted buyer build separate from the local deployment.
  ...(process.env.HOMEKIND_PACKAGE === '1' ? { distDir: 'releases/package-out' } : {}),
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: { unoptimized: true },
};
export default config;
