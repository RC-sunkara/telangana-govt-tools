import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    const publicKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || keyId;

    if (!keyId || !keySecret || !publicKeyId) {
      return NextResponse.json(
        { error: 'Razorpay API keys are not configured in .env.local.' },
        { status: 500 }
      );
    }

    const { amountInPaise = 4900, receiptNote = 'official_a4_export' } = await req.json();

    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: 'INR',
        receipt: `${receiptNote}_${Date.now()}`,
      }),
    });

    const order = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        { error: order.error?.description || 'Order creation failed' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: publicKeyId,
    });
  } catch {
    return NextResponse.json({ error: 'Internal server error creating payment order' }, { status: 500 });
  }
}
