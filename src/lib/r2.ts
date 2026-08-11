export const R2_CONFIG = {
  accountHash: 'b5f6e8d94736047d7cc5368e52b4eadc',
  bucketName: 'pcb',
  region: 'Asia-Pacific (APAC)',
  s3Endpoint: 'https://b5f6e8d94736047d7cc5368e52b4eadc.r2.cloudflarestorage.com/pcb',
  corsAllowedOrigins: ['http://localhost:3000', 'https://pcb.in', 'https://pcb.pages.dev'],
};

export function getR2VideoUrl(videoKey: string): string {
  return `${R2_CONFIG.s3Endpoint}/${videoKey}`;
}
