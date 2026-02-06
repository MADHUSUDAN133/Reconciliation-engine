'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { PaymentForm } from '@/components/reconciliation/payment-form'
import { Shader, ChromaFlow, Swirl } from "shaders/react"
import { CustomCursor } from "@/components/custom-cursor"
import { GrainOverlay } from "@/components/grain-overlay"

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)
  const shaderContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <main className="relative w-full overflow-x-hidden bg-background">
      <CustomCursor />
      <GrainOverlay />

      {/* Animated Background - Same as Home Page */}
      <div
        ref={shaderContainerRef}
        className={`fixed inset-0 z-0 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        style={{ contain: "strict" }}
      >
        <Shader className="h-full w-full">
          <Swirl
            colorA="#1275d8"
            colorB="#e19136"
            speed={0.8}
            detail={0.8}
            blend={50}
            coarseX={40}
            coarseY={40}
            mediumX={40}
            mediumY={40}
            fineX={40}
            fineY={40}
          />
          <ChromaFlow
            baseColor="#0066ff"
            upColor="#0066ff"
            downColor="#d1d1d1"
            leftColor="#e19136"
            rightColor="#e19136"
            intensity={0.9}
            radius={1.8}
            momentum={25}
            maskType="alpha"
            opacity={0.97}
          />
        </Shader>
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen">
        {/* Navbar */}
        <nav className="border-b border-border/20 bg-white/40 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-2xl font-light text-black font-sans">Charges</Link>
              <div className="flex items-center gap-4">
                <Link href="/" className="text-sm font-light text-white/90 hover:text-foreground transition">
                  Home
                </Link>
                <Link href="/reconciliation/dashboard">
                  <Button variant="outline" className="font-light bg-transparent">Dashboard</Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 text-slide-down">
            <span className="text-sm font-light text-black">LIVE DEMO - RAZORPAY TEST MODE</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-light text-black mb-6 leading-tight text-slide-up font-serif uppercase">
            PAYMENT RECONCILIATION ENGINE
          </h1>

          <p className="text-lg text-white mb-4 max-w-2xl mx-auto font-light text-fade" style={{ animationDelay: '100ms' }}>
            Experience real-time payment reconciliation with complete transparency. See exactly how payment gateway charges are calculated, verified, and explained.
          </p>

          <p className="text-sm text-white/80 mb-12 max-w-2xl mx-auto text-fade" style={{ animationDelay: '150ms' }}>
            This interactive demo uses Razorpay test mode to demonstrate live reconciliation, MDR calculation, GST breakdown, and settlement verification.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
            {[
              { value: '2%', label: 'MDR RATE' },
              { value: '18%', label: 'GST RATE' },
              { value: 'LIVE', label: 'RECONCILIATION' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-lg rounded-lg border border-border/30 shadow-md p-4 text-scale" style={{ animationDelay: `${200 + i * 80}ms` }}>
                <div className="text-2xl font-light text-black text-fade" style={{ animationDelay: `${220 + i * 80}ms` }}>{stat.value}</div>
                <div className="text-sm text-white/80 text-fade uppercase" style={{ animationDelay: `${240 + i * 80}ms` }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Payment Form */}
          <div className="max-w-3xl mx-auto">
            <PaymentForm />
          </div>
        </div>

        {/* How It Works Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12">
          <h2 className="text-4xl font-light text-center mb-4 text-black uppercase">HOW IT WORKS</h2>
          <p className="text-center text-white/90 mb-12 max-w-2xl mx-auto">
            Our reconciliation engine provides complete transparency into payment processing with automated verification and detailed breakdowns.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-border/30 p-6 text-center hover:bg-white/15 transition-all">
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                1
              </div>
              <h3 className="font-bold text-lg mb-3 text-black uppercase">ENTER AMOUNT</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                Input any payment amount and instantly see live calculations for MDR, GST, and expected settlement before making the payment.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-border/30 p-6 text-center hover:bg-white/15 transition-all">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                2
              </div>
              <h3 className="font-bold text-lg mb-3 text-black uppercase">PROCESS PAYMENT</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                Complete the payment through Razorpay's secure checkout. Our system captures all transaction details and fee breakdowns in real-time.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-border/30 p-6 text-center hover:bg-white/15 transition-all">
              <div className="bg-gradient-to-br from-pink-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                3
              </div>
              <h3 className="font-bold text-lg mb-3 text-black uppercase">VIEW RECONCILIATION</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                See detailed reconciliation comparing expected vs actual charges, with complete transparency into every rupee deducted.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12">
          <h2 className="text-4xl font-light text-center mb-4 text-black uppercase">KEY FEATURES</h2>
          <p className="text-center text-white/90 mb-12 max-w-2xl mx-auto">
            Powerful features designed to give you complete control and visibility over your payment processing.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '⚡', title: 'REAL-TIME CALCULATION', desc: 'Instant MDR and GST calculations as you enter payment amounts' },
              { icon: '🔍', title: 'COMPLETE TRANSPARENCY', desc: 'See exactly where every rupee goes with detailed breakdowns' },
              { icon: '✓', title: 'AUTOMATED VERIFICATION', desc: 'Automatic comparison of expected vs actual deductions' },
              { icon: '📊', title: 'DETAILED DASHBOARD', desc: 'Track all transactions with comprehensive reconciliation reports' },
              { icon: '💰', title: 'REVENUE RECOVERY', desc: 'Identify and recover hidden charges and discrepancies' },
              { icon: '🎯', title: 'ACCURATE PREDICTIONS', desc: 'Know your exact settlement amount before payment' },
              { icon: '📈', title: 'ANALYTICS & INSIGHTS', desc: 'Understand payment patterns and optimize costs' },
              { icon: '🔒', title: 'SECURE & COMPLIANT', desc: 'Bank-grade security with full regulatory compliance' },
            ].map((feature, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-lg rounded-lg border border-border/30 p-5 hover:bg-white/15 transition-all text-scale" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="font-bold text-sm mb-2 text-black uppercase">{feature.title}</h3>
                <p className="text-xs text-white/90 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12">
          <h2 className="text-4xl font-light text-center mb-4 text-black uppercase">WHY USE THIS PLATFORM</h2>
          <p className="text-center text-white/90 mb-12 max-w-2xl mx-auto">
            Transform how you understand and manage payment processing with our comprehensive reconciliation solution.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-border/30 p-8">
              <h3 className="text-2xl font-bold mb-4 text-black uppercase">FOR MERCHANTS</h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start">
                  <span className="text-black mr-3 mt-1">✓</span>
                  <span>Recover thousands in hidden charges and incorrect deductions monthly</span>
                </li>
                <li className="flex items-start">
                  <span className="text-black mr-3 mt-1">✓</span>
                  <span>Reduce reconciliation time from hours to minutes with automation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-black mr-3 mt-1">✓</span>
                  <span>Gain complete visibility into payment gateway charges and fees</span>
                </li>
                <li className="flex items-start">
                  <span className="text-black mr-3 mt-1">✓</span>
                  <span>Make informed decisions with accurate settlement predictions</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-border/30 p-8">
              <h3 className="text-2xl font-bold mb-4 text-black uppercase">FOR FINANCE TEAMS</h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start">
                  <span className="text-black mr-3 mt-1">✓</span>
                  <span>Eliminate manual spreadsheet work with automated reconciliation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-black mr-3 mt-1">✓</span>
                  <span>Detect discrepancies immediately with real-time verification</span>
                </li>
                <li className="flex items-start">
                  <span className="text-black mr-3 mt-1">✓</span>
                  <span>Generate audit-ready reports with complete transaction history</span>
                </li>
                <li className="flex items-start">
                  <span className="text-black mr-3 mt-1">✓</span>
                  <span>Build stakeholder trust with transparent, verifiable records</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Details Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-border/30 p-8">
            <h2 className="text-3xl font-light text-center mb-6 text-black uppercase">TECHNICAL SPECIFICATIONS</h2>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-lg font-bold mb-3 text-black uppercase">Calculation Method</h3>
                <div className="space-y-2 text-sm text-white/90">
                  <p><strong className="text-black">MDR:</strong> Payment Amount × 2%</p>
                  <p><strong className="text-black">GST:</strong> MDR × 18%</p>
                  <p><strong className="text-black">Total Deduction:</strong> MDR + GST</p>
                  <p><strong className="text-black">Settlement:</strong> Amount - Total Deduction</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-3 text-black uppercase">Integration Details</h3>
                <div className="space-y-2 text-sm text-white/90">
                  <p><strong className="text-black">Gateway:</strong> Razorpay Test Mode</p>
                  <p><strong className="text-black">Processing:</strong> Real-time verification</p>
                  <p><strong className="text-black">Storage:</strong> Secure local persistence</p>
                  <p><strong className="text-black">Updates:</strong> Instant reconciliation</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
              <h3 className="text-lg font-bold mb-3 text-black uppercase">Example Calculation</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-black mb-1">₹1,000</div>
                  <div className="text-xs text-white/80 uppercase">Payment Amount</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-black mb-1">₹20.00</div>
                  <div className="text-xs text-white/80 uppercase">MDR (2%)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-black mb-1">₹3.60</div>
                  <div className="text-xs text-white/80 uppercase">GST (18%)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-black mb-1">₹976.40</div>
                  <div className="text-xs text-white/80 uppercase">Settlement</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12 text-center">
          <div className="bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl border border-border/30 p-12">
            <h2 className="text-4xl font-light mb-4 text-black uppercase">READY TO GET STARTED?</h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Try the demo above with any amount to see how payment reconciliation works in real-time. Experience complete transparency and automated verification.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/reconciliation/dashboard">
                <Button size="lg" className="font-light uppercase">
                  View Dashboard
                </Button>
              </Link>
              <Link href="/">
                <Button size="lg" variant="outline" className="font-light uppercase bg-white/10 backdrop-blur-md">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

