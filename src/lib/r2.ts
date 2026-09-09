export const R2_CONFIG = {
  accountHash: '59c3664f6fa4641913319c39b4b6047b',
  bucketName: 'pcb-data',
  region: 'Asia-Pacific (APAC)',
  s3Endpoint: 'https://59c3664f6fa4641913319c39b4b6047b.r2.cloudflarestorage.com/pcb-data',
  corsAllowedOrigins: ['http://localhost:3000', 'https://pcb.in', 'https://pcb.pages.dev'],
};

export function getR2VideoUrl(videoKey: string): string {
  return `${R2_CONFIG.s3Endpoint}/${videoKey}`;
}
