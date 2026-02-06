import { NextRequest, NextResponse } from 'next/server'
import Razorpay from 'razorpay'

// Check if we're in demo mode (no real credentials)
const isDemoMode = !process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID === 'rzp_test_your_key_id_here'

const razorpay = isDemoMode ? null : new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
})

export async function POST(request: NextRequest) {
  try {
    const { amount, currency } = await request.json()

    if (!amount || !currency) {
      return NextResponse.json(
        { error: 'Amount and currency are required' },
        { status: 400 }
      )
    }

    // Demo mode: Create a mock order
    if (isDemoMode) {
      const mockOrder = {
        id: `order_demo_${Date.now()}`,
        entity: 'order',
        amount: amount,
        amount_paid: 0,
        amount_due: amount,
        currency: currency,
        receipt: `receipt_${Date.now()}`,
        status: 'created',
        attempts: 0,
        created_at: Math.floor(Date.now() / 1000),
      }

      console.log('🎭 DEMO MODE: Created mock order', mockOrder)
      return NextResponse.json(mockOrder)
    }

    // Real mode: Use actual Razorpay
    const order = await razorpay!.orders.create({
      amount: amount, // in paise
      currency: currency,
      receipt: `receipt_${Date.now()}`,
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
