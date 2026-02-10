/** @type {import('next').NextConfig} */
const nextConfig = {
  // 图片域名配置（用于外部图片）
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Server Actions 配置
  experimental: {
    serverActions: {
      bodySizeLimit: '5gb', // 允许上传最大 5GB 文件
    },
  },
};

export default nextConfig;
