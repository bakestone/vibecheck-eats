/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'restapi.amap.com'],
    unoptimized: true, // 静态导出需要
  },
  // 取消下面注释可导出为纯静态站点（但会禁用 API Routes）
  // output: 'export',
}

export default nextConfig
