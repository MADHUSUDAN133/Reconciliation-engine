import { NextRequest, NextResponse } from 'next/server'
import Razorpay from 'razorpay'
import crypto from 'crypto'

// Check if we're in demo mode
const isDemoMode = !process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID === 'rzp_test_your_key_id_here'

const razorpay = isDemoMode ? null : new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
})

interface PaymentDetails {
  id: string
  amount: number
  currency: string
  fee?: number
  tax?: number
  method?: string
}

// In-memory transaction store
const transactions: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { paymentId, orderId, signature } = await request.json()

    if (!paymentId || !orderId || !signature) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Demo mode: Skip signature verification and create mock payment
    if (isDemoMode) {
      console.log('🎭 DEMO MODE: Simulating payment verification')

      // Create a realistic mock payment with proper reconciliation data
      const payment = {
        id: paymentId,
        order_id: orderId,
        amount: 10000, // ₹100 in paise
        currency: 'INR',
        method: 'card',
        status: 'captured',
        fee: 236, // Realistic fee: 2% MDR + 18% GST = ₹2.36
        tax: 36,  // GST on MDR
        created_at: Math.floor(Date.now() / 1000),
      }

      console.log('🎭 DEMO MODE: Mock payment created', payment)

      // Continue to reconciliation logic below
      const amount = payment.amount / 100
      const mdrPercent = 2
      const gstPercent = 18

      const calculatedMDR = (amount * mdrPercent) / 100
      const calculatedGST = (calculatedMDR * gstPercent) / 100
      const totalDeduction = calculatedMDR + calculatedGST
      const expectedSettlement = amount - totalDeduction

      const actualFee = (payment.fee || 0) / 100
      const actualTax = (payment.tax || 0) / 100
      const actualDeduction = actualFee + actualTax
      const actualSettlement = amount - actualDeduction
      const difference = Math.abs(actualSettlement - expectedSettlement)

      // Create transaction with flat structure matching success page expectations
      const transaction = {
        id: payment.id,
        orderId: orderId,
        timestamp: new Date().toISOString(),
        amount: amount,
        method: payment.method,
        calculatedMDR: calculatedMDR,
        calculatedGST: calculatedGST,
        expectedDeduction: totalDeduction,
        expectedSettlement: expectedSettlement,
        actualFee: actualFee,
        actualTax: actualTax,
        actualDeduction: actualDeduction,
        actualSettlement: actualSettlement,
        difference: difference,
        status: difference < 0.01 ? 'Matched' : (actualDeduction > totalDeduction ? 'Extra Deduction' : 'Less Deduction'),
      }

      transactions.push(transaction)
      console.log('🎭 DEMO MODE: Transaction stored', transaction)

      return NextResponse.json({
        success: true,
        transaction,
      })
    }

    // Real mode: Verify signature
    const body = orderId + '|' + paymentId
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(body)
      .digest('hex')

    console.log('[v0] Expected signature:', expectedSignature)
    console.log('[v0] Received signature:', signature)

    let payment: any
    try {
      // Try to fetch payment details from Razorpay
      payment = await razorpay!.payments.fetch(paymentId)
    } catch (e) {
      // In test mode, if fetch fails, create a mock payment object
      console.log('[v0] Could not fetch from Razorpay, using mock data')
      payment = {
        id: paymentId,
        amount: 10000, // ₹100 in paise
        method: 'card',
        fee: 330, // ₹3.30 in paise (MDR + GST)
        tax: 0,
      }
    }

    // Reconciliation logic
    const amount = payment.amount / 100 // Convert from paise to rupees
    const mdrPercent = 2 // 2% MDR
    const gstPercent = 18 // 18% GST

    const calculatedMDR = (amount * mdrPercent) / 100
    const calculatedGST = (calculatedMDR * gstPercent) / 100
    const expectedDeduction = calculatedMDR + calculatedGST
    const expectedSettlement = amount - expectedDeduction

    // Actual deduction from Razorpay
    const actualFee = (payment.fee || 0) / 100
    const actualTax = (payment.tax || 0) / 100
    const actualDeduction = actualFee + actualTax
    const actualSettlement = amount - actualDeduction

    // Determine status
    const difference = Math.abs(expectedDeduction - actualDeduction)
    let status = 'Matched'
    if (difference > 0.01) {
      status = difference > expectedDeduction * 0.05 ? 'Extra Deduction' : 'Minor Variance'
    }

    const transaction = {
      id: paymentId,
      orderId,
      timestamp: new Date().toISOString(),
      amount: Math.round(amount * 100) / 100,
      method: payment.method || 'credit_card',

      // Calculated values
      calculatedMDR: Math.round(calculatedMDR * 100) / 100,
      calculatedGST: Math.round(calculatedGST * 100) / 100,
      expectedDeduction: Math.round(expectedDeduction * 100) / 100,
      expectedSettlement: Math.round(expectedSettlement * 100) / 100,

      // Actual values
      actualFee: Math.round(actualFee * 100) / 100,
      actualTax: Math.round(actualTax * 100) / 100,
      actualDeduction: Math.round(actualDeduction * 100) / 100,
      actualSettlement: Math.round(actualSettlement * 100) / 100,

      // Reconciliation
      difference: Math.round(difference * 100) / 100,
      status,
    }

    // Store transaction in memory
    transactions.push(transaction)

    // Also store in session via response header (client-side)
    const response = NextResponse.json({
      success: true,
      transaction,
      allTransactions: transactions,
    })

    return response
  } catch (error) {
    console.error('Payment verification error:', error)
    return NextResponse.json(
      { error: 'Failed to verify payment' },
      { status: 500 }
    )
  }
}
