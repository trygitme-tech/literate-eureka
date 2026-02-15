/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimized for Vercel Serverless Functions
  output: 'standalone',
  
  async headers() {
    const isDev = process.env.NODE_ENV === 'development';
    
    if (isDev) {
      // Development: Permissive CSP
      return [
        {
          source: '/(.*)',
          headers: [
            {
              key: 'Content-Security-Policy',
              value: [
                "default-src 'self'",
                "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
                "style-src 'self' 'unsafe-inline'",
                "img-src 'self' data: https: blob:",
                "connect-src 'self' https:",
                "font-src 'self' data:",
                "object-src 'none'",
                "media-src 'self'",
                "frame-src 'self'",
                "worker-src 'self' blob:",
                "child-src 'self' blob:",
                "base-uri 'self'"
              ].join('; ')
            }
          ]
        }
      ];
    }

    // Production: Secure but functional CSP
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https: blob:",
              "connect-src 'self' https:",
              "font-src 'self' data:",
              "object-src 'none'",
              "media-src 'self'",
              "frame-src 'self'",
              "worker-src 'self' blob:",
              "child-src 'self' blob:",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'"
            ].join('; ')
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          }
        ]
      }
    ];
  },
  
  poweredByHeader: false,
  
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb'
    }
  },
  
  // Vercel-specific optimizations
  compress: true,
  
  // Image Optimization for Vercel
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  }
};

export default nextConfig;
