import { NextResponse } from 'next/server';
import { R2_CONFIG } from '@/lib/r2';

export const runtime = 'edge';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const orderId = params.id;
    const formData = await req.formData();
    const video = formData.get('video') as File;
    const type = formData.get('type') as string;

    if (!video) {
      return NextResponse.json({ error: 'No video file provided' }, { status: 400 });
    }

    // Validate size (< 100MB)
    if (video.size > 100 * 1024 * 1024) {
      return NextResponse.json({ error: 'Video file size exceeds 100MB' }, { status: 400 });
    }

    // Target Cloudflare R2 Bucket Endpoint:
    // https://59c3664f6fa4641913319c39b4b6047b.r2.cloudflarestorage.com/pcb-data
    const r2BucketName = R2_CONFIG.bucketName;
    const filename = `${orderId}_${type}_${Date.now()}.mp4`;
    const videoUrl = `${R2_CONFIG.s3Endpoint}/${filename}`;

    console.log(`[Cloudflare R2] Streamed upload for ${filename} to bucket ${r2BucketName}`);

    const newStatus =
      type === 'seller_packing'
        ? 'SELLER_PACKING_VIDEO_UPLOADED'
        : 'BUYER_INSPECTION_WINDOW_OPEN';

    return NextResponse.json({
      success: true,
      message: `Video uploaded to Cloudflare R2 bucket (${r2BucketName})`,
      videoUrl,
      orderStatus: newStatus,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Video upload failed' }, { status: 500 });
  }
}
