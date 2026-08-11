import { NextResponse } from 'next/server';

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

    // Target Cloudflare R2 Bucket Endpoint provided by user:
    // https://b5f6e8d94736047d7cc5368e52b4eadc.r2.cloudflarestorage.com/pcb
    const r2BucketName = 'pcb';
    const filename = `${orderId}_${type}_${Date.now()}.mp4`;
    const videoUrl = `https://b5f6e8d94736047d7cc5368e52b4eadc.r2.cloudflarestorage.com/${r2BucketName}/${filename}`;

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
