import { NextResponse } from 'next/server';

export async function GET() {
  // Use the public key for client-side checkout
  // The private key (RAZORPAY_KEY_SECRET) is only used on the server for verification
  const keyId = process.env.RAZORPAY_KEY_ID;

  // Demo mode: Return a demo key
  if (!keyId || keyId === 'rzp_test_your_key_id_here') {
    console.log('🎭 DEMO MODE: Returning demo Razorpay key');
    return NextResponse.json({ key: 'rzp_test_demo_key_for_testing' });
  }

  return NextResponse.json({ key: keyId });
}
