'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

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

export default function PaymentPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [razorpayKey, setRazorpayKey] = useState<string | null>(null)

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
          amount: 10000, // ₹100 in paise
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

      console.log('🔍 Payment mode check:', { razorpayKey, isDemoMode })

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
          window.location.href = `/reconciliation/success?order_id=${mockResponse.razorpay_order_id}&payment_id=${mockResponse.razorpay_payment_id}`
        } else {
          setError(paymentData.error || 'Payment verification failed. Please try again.')
          setLoading(false)
        }

        return
      }

      // Real Razorpay mode
      console.log('💳 REAL MODE: Using actual Razorpay')

      // Check if Razorpay SDK is loaded BEFORE creating options
      if (!window.Razorpay) {
        setError('Razorpay SDK not loaded. This should not happen in real mode. Please refresh the page.')
        setLoading(false)
        return
      }

      const options = {
        key: razorpayKey,
        amount: 10000,
        currency: 'INR',
        name: 'Charges Reconciliation Demo',
        description: 'Test Payment for Reconciliation',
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
              window.location.href = `/reconciliation/success?order_id=${response.razorpay_order_id}&payment_id=${response.razorpay_payment_id}`
            } else {
              setError(paymentData.error || 'Payment verification failed. Please try again.')
              setLoading(false)
            }
          } catch (err) {
            setError('Payment verification failed. Please try again.')
            setLoading(false)
          }
        },
        prefill: {
          name: 'Test User',
          email: 'test@example.com',
          contact: '9876543210',
        },
        theme: {
          color: '#3B82F6',
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen">
      {/* Navbar */}
      <nav className="border-b border-border/20 bg-white/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link href="/reconciliation" className="text-2xl font-light text-primary font-sans">
              Charges
            </Link>
            <Link href="/reconciliation/dashboard">
              <Button variant="outline" className="font-light bg-transparent">Dashboard</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Payment Container */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white/90 rounded-lg shadow-lg p-8 border border-border/30 text-scale">
          <h1 className="text-3xl font-light mb-2 text-foreground text-fade font-serif">Make Test Payment</h1>
          <p className="text-foreground/70 mb-8 text-fade" style={{ animationDelay: '50ms' }}>
            Click below to open Razorpay checkout and make a test payment of ₹100
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-fade">
              {error}
            </div>
          )}

          {/* Payment Details */}
          <div className="mb-8 space-y-4 text-fade" style={{ animationDelay: '100ms' }}>
            <div className="flex justify-between items-center p-4 bg-white/60 rounded-lg border border-border/30">
              <span className="text-foreground/70">Amount</span>
              <span className="text-2xl font-light text-primary">₹100</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/60 rounded-lg border border-border/30 text-fade" style={{ animationDelay: '120ms' }}>
                <div className="text-sm text-foreground/60 mb-1">MDR (2%)</div>
                <div className="text-lg font-light text-foreground">₹2.00</div>
              </div>
              <div className="p-4 bg-white/60 rounded-lg border border-border/30 text-fade" style={{ animationDelay: '140ms' }}>
                <div className="text-sm text-foreground/60 mb-1">GST (18% of MDR)</div>
                <div className="text-lg font-light text-foreground">₹0.36</div>
              </div>
            </div>

            <div className="p-4 bg-blue-50/80 border border-border/30 rounded-lg text-fade" style={{ animationDelay: '160ms' }}>
              <div className="text-sm text-foreground/70 mb-1">Expected Settlement</div>
              <div className="text-2xl font-light text-primary">₹97.64</div>
            </div>
          </div>

          {/* Info Box */}
          <div className="mb-8 p-4 bg-accent/10 border border-border/30 rounded-lg text-fade" style={{ animationDelay: '180ms' }}>
            <p className="text-sm text-foreground/75">
              <span className="font-light">Note:</span> This is a test payment. No actual charges will be made. After payment, you'll see the live reconciliation dashboard comparing expected vs actual Razorpay deductions.
            </p>
          </div>

          {/* CTA Button */}
          <div className="text-fade" style={{ animationDelay: '200ms' }}>
            <Button
              size="lg"
              onClick={handlePayment}
              disabled={loading}
              className="w-full font-light"
            >
              {loading ? 'Opening Checkout...' : 'Pay ₹100 with Razorpay'}
            </Button>

            <Link href="/reconciliation">
              <Button variant="outline" className="w-full mt-3 bg-white/40 font-light hover:bg-white/60">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
