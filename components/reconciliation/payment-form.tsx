'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

interface RazorpayResponse {
  razorpay_payment_id: string
  razorpay_order_id: string
  razorpay_signature: string
}

declare global {
  interface Window {
    Razorpay: any
  }
}

export function PaymentForm() {
  const [amount, setAmount] = useState<string>('100') // Default ₹100
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [razorpayKey, setRazorpayKey] = useState<string | null>(null)
  const [paymentComplete, setPaymentComplete] = useState(false)
  const router = useRouter()

  // Calculate reconciliation values based on amount
  const amountValue = parseFloat(amount) || 0
  const mdrPercent = 2
  const gstPercent = 18
  const calculatedMDR = (amountValue * mdrPercent) / 100
  const calculatedGST = (calculatedMDR * gstPercent) / 100
  const totalDeduction = calculatedMDR + calculatedGST
  const expectedSettlement = amountValue - totalDeduction


  useEffect(() => {
    // Fetch Razorpay key from server
    const fetchKey = async () => {
      try {
        const response = await fetch('/api/reconciliation/get-key')
        const data = await response.json()
        setRazorpayKey(data.key)

        // Only load Razorpay script if not in demo mode
        const isDemoMode = data.key === 'rzp_test_demo_key_for_testing'

        if (!isDemoMode) {
          // Load Razorpay script for real payments
          const script = document.createElement('script')
          script.src = 'https://checkout.razorpay.com/v1/checkout.js'
          script.async = true
          document.body.appendChild(script)

          return () => {
            if (document.body.contains(script)) {
              document.body.removeChild(script)
            }
          }
        }
      } catch (err) {
        setError('Failed to load payment configuration')
      }
    }

    fetchKey()
  }, [])


  const handlePayment = async () => {
    // Validate amount
    if (!amountValue || amountValue <= 0) {
      setError('Please enter a valid amount')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Create order on server
      const orderResponse = await fetch('/api/reconciliation/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Math.round(amountValue * 100), // Convert to paise
          currency: 'INR',
        }),
      })

      if (!orderResponse.ok) {
        throw new Error('Failed to create order')
      }

      const { id: orderId } = await orderResponse.json()

      if (!razorpayKey) {
        setError('Payment system not ready. Please refresh and try again.')
        setLoading(false)
        return
      }

      // Check if we're in demo mode
      const isDemoMode = razorpayKey === 'rzp_test_demo_key_for_testing'

      console.log('🔍 Payment mode check (PaymentForm):', { razorpayKey, isDemoMode })

      if (isDemoMode) {
        // Demo mode: Simulate payment success
        console.log('🎭 DEMO MODE: Simulating Razorpay checkout')

        // Simulate a delay for realistic UX
        await new Promise(resolve => setTimeout(resolve, 1500))

        // Create mock Razorpay response
        const mockResponse = {
          razorpay_payment_id: `pay_demo_${Date.now()}`,
          razorpay_order_id: orderId,
          razorpay_signature: `demo_signature_${Date.now()}`,
        }

        console.log('🎭 DEMO MODE: Mock payment response', mockResponse)

        // Verify payment on server (which will also use demo mode)
        const verifyResponse = await fetch('/api/reconciliation/verify-payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            paymentId: mockResponse.razorpay_payment_id,
            orderId: mockResponse.razorpay_order_id,
            signature: mockResponse.razorpay_signature,
          }),
        })

        const paymentData = await verifyResponse.json()

        if (paymentData.success && paymentData.transaction) {
          // Store transaction in localStorage for persistence
          const transactions = JSON.parse(
            localStorage.getItem('transactions') || '[]'
          )
          transactions.push(paymentData.transaction)
          localStorage.setItem('transactions', JSON.stringify(transactions))

          // Store in session for immediate access
          sessionStorage.setItem('lastTransaction', JSON.stringify(paymentData.transaction))

          // Redirect to success page
          router.push(`/reconciliation/success?order_id=${mockResponse.razorpay_order_id}&payment_id=${mockResponse.razorpay_payment_id}`)
        } else {
          setError(paymentData.error || 'Payment verification failed. Please try again.')
          setLoading(false)
        }

        // Important: Return here to prevent real Razorpay code from executing
        return
      }

      // Real Razorpay mode
      console.log('💳 REAL MODE: Using actual Razorpay')

      // Check if Razorpay SDK is loaded BEFORE creating options
      if (!window.Razorpay) {
        setError('Razorpay SDK not loaded. Please refresh the page.')
        setLoading(false)
        return
      }

      // Razorpay options
      const options = {
        key: razorpayKey,
        amount: Math.round(amountValue * 100), // Dynamic amount in paise
        currency: 'INR',
        name: 'Charges Reconciliation',
        description: `Payment of ₹${amountValue.toFixed(2)}`,
        order_id: orderId,
        handler: async (response: RazorpayResponse) => {
          try {
            // Verify payment on server
            const verifyResponse = await fetch('/api/reconciliation/verify-payment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                signature: response.razorpay_signature,
              }),
            })

            const verifyData = await verifyResponse.json()

            if (verifyData.success) {
              // Store transaction in localStorage for persistence
              const transactions = JSON.parse(
                localStorage.getItem('transactions') || '[]'
              )
              transactions.push(verifyData.transaction)
              localStorage.setItem('transactions', JSON.stringify(transactions))

              // Show success and redirect to success page
              setPaymentComplete(true)
              setTimeout(() => {
                router.push(`/reconciliation/success?order_id=${response.razorpay_order_id}&payment_id=${response.razorpay_payment_id}`)
              }, 1500)
            } else {
              setError(verifyData.error || 'Payment verification failed')
            }
          } catch (err) {
            setError('Error verifying payment')
          } finally {
            setLoading(false)
          }
        },
        prefill: {
          name: 'Demo User',
          email: 'demo@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#3557DC',
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed')
      setLoading(false)
    }
  }

  const [customerName, setCustomerName] = useState('Guest User')
  const [referenceId, setReferenceId] = useState('')

  useEffect(() => {
    setReferenceId(`REF-${Math.floor(100000 + Math.random() * 900000)}`)
  }, [])

  return (
    <div className="w-full">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg border border-border/30 p-8 text-scale">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-light mb-2 text-black text-fade font-serif">Make Test Payment</h2>
          <p className="text-white/90 text-fade" style={{ animationDelay: '50ms' }}>
            Enter payment details to simulate a real-world transaction
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-black text-sm text-fade">
            {error}
          </div>
        )}

        {paymentComplete && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-black text-sm text-fade">
            ✓ Payment successful! Redirecting to dashboard...
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column: Input Fields */}
          <div className="space-y-6">
            <div className="text-fade" style={{ animationDelay: '100ms' }}>
              <label htmlFor="amount" className="block text-sm font-medium text-white/90 mb-2">
                Enter Amount (₹)
              </label>
              <input
                id="amount"
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 text-2xl font-light text-black bg-white/10 backdrop-blur-lg border border-border/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
                placeholder="100.00"
              />
            </div>

            <div className="text-fade" style={{ animationDelay: '110ms' }}>
              <label htmlFor="customerName" className="block text-sm font-medium text-white/90 mb-2">
                Customer Name
              </label>
              <input
                id="customerName"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-4 py-3 text-base font-light text-black bg-white/10 backdrop-blur-lg border border-border/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
                placeholder="Guest User"
              />
            </div>

            <div className="text-fade" style={{ animationDelay: '120ms' }}>
              <label className="block text-sm font-medium text-white/90 mb-2">
                Reference ID
              </label>
              <div className="w-full px-4 py-3 text-base font-light text-black/70 bg-white/5 border border-border/20 rounded-lg">
                {referenceId}
              </div>
            </div>
          </div>

          {/* Right Column: Breakdown */}
          <div className="flex flex-col justify-between">
            <div className="space-y-4 text-fade" style={{ animationDelay: '130ms' }}>
              <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-4 border-b border-black/10 pb-2">Charge Breakdown</h3>

              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/80">Transaction Amount</span>
                <span className="text-lg font-medium text-black">₹{amountValue.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/80">MDR Charges (2%)</span>
                <span className="text-black font-mono">₹{calculatedMDR.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/80">GST on MDR (18%)</span>
                <span className="text-black font-mono">₹{calculatedGST.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/80">Total Deduction</span>
                <span className="text-red-600 font-mono">- ₹{totalDeduction.toFixed(2)}</span>
              </div>

              <div className="mt-6 p-4 bg-blue-50/80 border border-blue-200/50 rounded-xl">
                <div className="text-sm text-black/60 mb-1 font-medium">Net Settlement Amount</div>
                <div className="text-3xl font-light text-black">₹{expectedSettlement.toFixed(2)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 mb-8 p-4 bg-accent/10 border border-border/30 rounded-lg text-fade" style={{ animationDelay: '140ms' }}>
          <p className="text-sm text-black/75 flex items-start gap-2">
            <span className="text-lg">ℹ️</span>
            <span>
              <span className="font-bold">Test Mode Active:</span> This transaction simulates a real payment flow.
              The system will generate a reconciliation report comparing these expected values with the actual gateway response.
            </span>
          </p>
        </div>

        {/* CTA Button */}
        <div className="text-fade" style={{ animationDelay: '160ms' }}>
          <Button
            size="lg"
            onClick={handlePayment}
            disabled={loading || paymentComplete || !amountValue || amountValue <= 0}
            className="w-full font-light h-14 text-lg"
          >
            {loading ? 'Processing Secure Checkout...' : paymentComplete ? 'Payment Complete!' : `Pay ₹${amountValue.toFixed(2)} Now`}
          </Button>
        </div>
      </div>
    </div>
  )
}





