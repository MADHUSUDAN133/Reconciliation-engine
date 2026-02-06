'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Shader, ChromaFlow, Swirl } from "shaders/react"
import { GrainOverlay } from "@/components/grain-overlay"

interface Transaction {
  id: string;
  orderId: string;
  timestamp: string;
  amount: number;
  method: string;
  calculatedMDR: number;
  calculatedGST: number;
  expectedDeduction: number;
  expectedSettlement: number;
  actualFee: number;
  actualTax: number;
  actualDeduction: number;
  actualSettlement: number;
  difference: number;
  status: string;
}

export function SuccessContent() {
  const searchParams = useSearchParams();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const shaderContainerRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    // Get transaction from sessionStorage
    const lastTransaction = sessionStorage.getItem('lastTransaction');
    if (lastTransaction) {
      try {
        const txn = JSON.parse(lastTransaction);
        setTransaction(txn);
      } catch (error) {
        console.error('Error parsing transaction:', error);
      }
    }
    setLoading(false);
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 flex items-center justify-center">
        <div className="text-foreground/70">Loading...</div>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-border/30 p-8 text-center">
          <h1 className="text-2xl font-light mb-4 text-foreground">No Transaction Found</h1>
          <p className="text-foreground/70 mb-6">Please make a payment first.</p>
          <Link href="/reconciliation/pay">
            <Button className="font-light">Make Payment</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background">
      <GrainOverlay />

      {/* Animated Background */}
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

      <div className="relative z-10 px-4 py-8">
        {/* Navbar */}
        <nav className="max-w-7xl mx-auto mb-8">
          <div className="flex justify-between items-center">
            <Link href="/reconciliation" className="text-2xl font-light text-black font-sans">
              Charges
            </Link>
            <Link href="/reconciliation/dashboard">
              <Button variant="outline" className="font-light bg-white/10 backdrop-blur-md">View All Transactions</Button>
            </Link>
          </div>
        </nav>

        <div className="max-w-5xl mx-auto w-full text-scale">
          {/* Success Header */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-lg border border-border/30 p-8 md:p-12 mb-6">
            <div className="text-center text-fade mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 mb-6">
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </div>
              <h1 className="text-4xl font-light uppercase text-black mb-2">
                Payment Successful
              </h1>
              <p className="text-lg text-white/90">
                Your payment has been processed and reconciled
              </p>
            </div>

            {/* Money Flow Visualization */}
            <div className="p-6 bg-white/5 backdrop-blur-md rounded-lg border border-white/20 mb-8 text-fade" style={{ animationDelay: '100ms' }}>
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-4">
                  ₹{transaction.amount.toFixed(2)}
                </div>
                <div className="flex items-center justify-center gap-2 text-white/80 text-sm mb-4">
                  <span>Customer Pays</span>
                  <ArrowRight className="w-4 h-4" />
                  <span>Razorpay Deducts ₹{transaction.actualDeduction.toFixed(2)}</span>
                  <ArrowRight className="w-4 h-4" />
                  <span>You Receive</span>
                </div>
                <div className="text-3xl font-bold text-green-400">
                  ₹{transaction.actualSettlement.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Transaction Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-fade" style={{ animationDelay: '150ms' }}>
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-lg border border-border/30">
                <div className="text-xs text-white/60 mb-1 uppercase">Payment ID</div>
                <div className="font-mono text-sm font-bold break-all text-black">{transaction.id}</div>
              </div>
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-lg border border-border/30">
                <div className="text-xs text-white/60 mb-1 uppercase">Order ID</div>
                <div className="font-mono text-sm font-bold break-all text-black">{transaction.orderId}</div>
              </div>
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-lg border border-border/30">
                <div className="text-xs text-white/60 mb-1 uppercase">Payment Method</div>
                <div className="text-sm font-bold capitalize text-black">{transaction.method}</div>
              </div>
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-lg border border-border/30">
                <div className="text-xs text-white/60 mb-1 uppercase">Timestamp</div>
                <div className="text-sm font-bold text-black">
                  {new Date(transaction.timestamp).toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          {/* Reconciliation Breakdown */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-lg border border-border/30 p-8 md:p-12 mb-6 text-scale">
            <h2 className="text-2xl font-light uppercase text-black mb-6 text-fade">
              Charges Breakdown & Reconciliation
            </h2>

            {/* Expected vs Actual Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Expected Deduction */}
              <div className="p-6 border border-blue-500/30 rounded-lg bg-blue-500/10 text-fade" style={{ animationDelay: '200ms' }}>
                <div className="text-xs font-semibold text-blue-300 mb-4 uppercase">Your Expected Deduction</div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Transaction Amount</span>
                    <span className="font-bold text-lg text-black">₹{transaction.amount.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-blue-500/20 pt-2"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">MDR (2%)</span>
                    <span className="font-bold text-black">₹{transaction.calculatedMDR.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">GST (18% of MDR)</span>
                    <span className="font-bold text-black">₹{transaction.calculatedGST.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-blue-500/30 pt-2 flex justify-between font-bold text-blue-200">
                    <span>Total Deduction</span>
                    <span>₹{transaction.expectedDeduction.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-green-400 text-lg">
                    <span>Expected Settlement</span>
                    <span>₹{transaction.expectedSettlement.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Actual Deduction */}
              <div className="p-6 border border-purple-500/30 rounded-lg bg-purple-500/10 text-fade" style={{ animationDelay: '250ms' }}>
                <div className="text-xs font-semibold text-purple-300 mb-4 uppercase">Razorpay Actual Deduction</div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Transaction Amount</span>
                    <span className="font-bold text-lg text-black">₹{transaction.amount.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-purple-500/20 pt-2"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Processing Fee</span>
                    <span className="font-bold text-black">₹{transaction.actualFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">GST</span>
                    <span className="font-bold text-black">₹{transaction.actualTax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-purple-500/30 pt-2 flex justify-between font-bold text-purple-200">
                    <span>Total Deduction</span>
                    <span>₹{transaction.actualDeduction.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-green-400 text-lg">
                    <span>Actual Settlement</span>
                    <span>₹{transaction.actualSettlement.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div className="text-center mb-6 text-fade" style={{ animationDelay: '300ms' }}>
              <div className={`inline-block px-6 py-3 rounded-full border text-sm font-bold ${transaction.status === 'Matched'
                ? 'bg-green-500/20 text-green-800 border-green-500/30'
                : transaction.status === 'Extra Deduction'
                  ? 'bg-red-500/20 text-red-800 border-red-500/30'
                  : 'bg-yellow-500/20 text-yellow-800 border-yellow-500/30'
                }`}>
                {transaction.status === 'Matched' && '✓ '}
                {transaction.status === 'Extra Deduction' && '⚠ '}
                Status: {transaction.status}
                {transaction.difference > 0 && ` (Difference: ₹${transaction.difference.toFixed(2)})`}
              </div>
            </div>

            {/* Explanation */}
            <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-lg text-fade" style={{ animationDelay: '350ms' }}>
              <h3 className="font-bold text-blue-200 mb-3 flex items-center gap-2">
                <span className="text-xl">💡</span>
                What Happened
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                From your transaction of ₹{transaction.amount.toFixed(2)}, Razorpay deducted ₹{transaction.actualFee.toFixed(2)} as processing fee
                and ₹{transaction.actualTax.toFixed(2)} as GST, totaling ₹{transaction.actualDeduction.toFixed(2)} in charges.
                Based on the standard 2% MDR rate, we expected a deduction of ₹{transaction.expectedDeduction.toFixed(2)}
                (₹{transaction.calculatedMDR.toFixed(2)} MDR + ₹{transaction.calculatedGST.toFixed(2)} GST).
                {transaction.difference > 0
                  ? ` There's a difference of ₹${transaction.difference.toFixed(2)}, which means you received ₹${transaction.difference.toFixed(2)} less than expected.`
                  : ' The charges match our calculations perfectly!'}
                {' '}Your final settlement amount is ₹{transaction.actualSettlement.toFixed(2)}.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-lg border border-border/30 p-8 text-scale">
            <div className="flex flex-col sm:flex-row gap-4 text-fade" style={{ animationDelay: '400ms' }}>
              <Link href="/reconciliation/dashboard" className="flex-1">
                <Button className="w-full font-light backdrop-blur-md" size="lg">
                  View Transaction History
                </Button>
              </Link>
              <Link href="/reconciliation/pay" className="flex-1">
                <Button variant="outline" className="w-full font-light bg-white/10 backdrop-blur-md hover:bg-white/20" size="lg">
                  Make Another Payment
                </Button>
              </Link>
            </div>
            <div className="text-center mt-6 text-fade" style={{ animationDelay: '450ms' }}>
              <Link href="/reconciliation" className="text-black hover:text-black/80 font-light transition">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
