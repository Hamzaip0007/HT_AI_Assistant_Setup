const host = (() => {
  try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname; } catch { return '**.supabase.co'; }
})();

module.exports = {
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: host, pathname: '/storage/v1/object/public/**' }],
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    }];
  },
};
