'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import Link from 'next/link'
import { ArrowRight, Download } from 'lucide-react'
import { Shader, ChromaFlow, Swirl } from "shaders/react"

import { GrainOverlay } from "@/components/grain-overlay"

interface Transaction {
  id: string
  orderId: string
  timestamp: string
  amount: number
  method: string
  calculatedMDR: number
  calculatedGST: number
  expectedDeduction: number
  expectedSettlement: number
  actualFee: number
  actualTax: number
  actualDeduction: number
  actualSettlement: number
  difference: number
  status: string
}

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const shaderContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    // Load transactions from localStorage
    const saved = localStorage.getItem('transactions')
    if (saved) {
      try {
        const data = JSON.parse(saved)
        if (Array.isArray(data)) {
          // Migrate old transaction format to new format
          const migratedData = data.map((txn: any) => {
            // Check if transaction has old nested structure
            if (txn.reconciliation) {
              console.log('Migrating old transaction format:', txn.id)
              return {
                id: txn.id,
                orderId: txn.orderId,
                timestamp: txn.timestamp,
                amount: txn.amount,
                method: txn.method,
                calculatedMDR: txn.reconciliation.expected.mdr,
                calculatedGST: txn.reconciliation.expected.gst,
                expectedDeduction: txn.reconciliation.expected.totalDeduction,
                expectedSettlement: txn.reconciliation.expected.settlement,
                actualFee: txn.reconciliation.actual.fee,
                actualTax: txn.reconciliation.actual.tax,
                actualDeduction: txn.reconciliation.actual.fee + txn.reconciliation.actual.tax,
                actualSettlement: txn.reconciliation.actual.settlement,
                difference: txn.reconciliation.variance.settlement,
                status: txn.reconciliation.status === 'matched' ? 'Matched' : 'Extra Deduction',
              }
            }
            // Already in new format
            return txn
          })

          setTransactions(migratedData)

          // Save migrated data back to localStorage
          localStorage.setItem('transactions', JSON.stringify(migratedData))
        }
      } catch (error) {
        console.error('Error loading transactions:', error)
        // Clear corrupted data
        localStorage.removeItem('transactions')
      }
    }
  }, [])

  const handleViewDetails = (transaction: Transaction) => {
    setSelectedTransaction(transaction)
    setShowModal(true)
  }

  const downloadTransaction = (transaction: Transaction) => {
    const data = {
      'Transaction ID': transaction.id,
      'Order ID': transaction.orderId,
      'Timestamp': new Date(transaction.timestamp).toLocaleString(),
      'Payment Amount': `₹${transaction.amount.toFixed(2)}`,
      'Payment Method': transaction.method,
      'Calculated MDR (2%)': `₹${transaction.calculatedMDR.toFixed(2)}`,
      'Calculated GST (18%)': `₹${transaction.calculatedGST.toFixed(2)}`,
      'Expected Total Deduction': `₹${transaction.expectedDeduction.toFixed(2)}`,
      'Expected Settlement': `₹${transaction.expectedSettlement.toFixed(2)}`,
      'Actual Fee': `₹${transaction.actualFee.toFixed(2)}`,
      'Actual Tax': `₹${transaction.actualTax.toFixed(2)}`,
      'Actual Total Deduction': `₹${transaction.actualDeduction.toFixed(2)}`,
      'Actual Settlement': `₹${transaction.actualSettlement.toFixed(2)}`,
      'Difference': `₹${transaction.difference.toFixed(2)}`,
      'Status': transaction.status,
    }

    const jsonStr = JSON.stringify(data, null, 2)
    const blob = new Blob([jsonStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `transaction-${transaction.id.substring(0, 8)}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadAllTransactions = () => {
    const csvHeader = 'Transaction ID,Order ID,Timestamp,Amount,Method,MDR,GST,Expected Deduction,Expected Settlement,Actual Fee,Actual Tax,Actual Deduction,Actual Settlement,Difference,Status\n'
    const csvRows = transactions.map(t =>
      `${t.id},${t.orderId},${new Date(t.timestamp).toLocaleString()},${t.amount.toFixed(2)},${t.method},${t.calculatedMDR.toFixed(2)},${t.calculatedGST.toFixed(2)},${t.expectedDeduction.toFixed(2)},${t.expectedSettlement.toFixed(2)},${t.actualFee.toFixed(2)},${t.actualTax.toFixed(2)},${t.actualDeduction.toFixed(2)},${t.actualSettlement.toFixed(2)},${t.difference.toFixed(2)},${t.status}`
    ).join('\n')

    const csvContent = csvHeader + csvRows
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `all-transactions-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // Calculate summary stats
  const totalTransactions = transactions.length
  const grossAmount = transactions.reduce((sum, t) => sum + t.amount, 0)
  const totalCharges = transactions.reduce((sum, t) => sum + t.actualDeduction, 0)
  const netSettlement = transactions.reduce((sum, t) => sum + t.actualSettlement, 0)
  const totalMDR = transactions.reduce((sum, t) => sum + t.calculatedMDR, 0)
  const totalGST = transactions.reduce((sum, t) => sum + t.calculatedGST, 0)
  const matchedCount = transactions.filter(t => t.status === 'Matched').length
  const discrepancyCount = transactions.filter(t => t.status !== 'Matched').length

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Matched':
        return 'bg-green-100 text-black border-green-200'
      case 'Extra Deduction':
        return 'bg-red-100 text-black border-red-200'
      default:
        return 'bg-yellow-100 text-black border-yellow-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Matched':
        return '✓'
      case 'Extra Deduction':
        return '⚠'
      default:
        return '•'
    }
  }

  return (
    <main className="relative w-full overflow-x-hidden bg-background">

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
              <Link href="/reconciliation" className="text-2xl font-light text-black font-sans">
                Charges
              </Link>
              <div className="flex items-center gap-4">
                {transactions.length > 0 && (
                  <Button
                    variant="outline"
                    className="font-light bg-white/10 backdrop-blur-md"
                    onClick={downloadAllTransactions}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download All
                  </Button>
                )}
                <Link href="/reconciliation">
                  <Button className="font-light">Make Another Payment</Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8 text-scale">
            <h1 className="text-5xl font-light mb-2 text-black text-fade font-serif uppercase">RECONCILIATION DASHBOARD</h1>
            <p className="text-white/90 text-fade" style={{ animationDelay: '50ms' }}>Live reconciliation and analytics of payment gateway charges</p>
          </div>

          {transactions.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-border/30 shadow-md p-12 text-center text-scale">
              <h2 className="text-2xl font-light mb-2 text-black text-fade uppercase">NO TRANSACTIONS YET</h2>
              <p className="text-white/90 mb-6 text-fade" style={{ animationDelay: '50ms' }}>Make your first test payment to see the reconciliation dashboard</p>
              <Link href="/reconciliation">
                <Button size="lg" className="font-light text-fade uppercase" style={{ animationDelay: '100ms' }}>Make Test Payment</Button>
              </Link>
            </div>
          ) : (
            <>
              {/* Summary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                {[
                  { label: 'TOTAL TRANSACTIONS', value: totalTransactions, type: 'count', color: 'text-black' },
                  { label: 'GROSS AMOUNT', value: `₹${grossAmount.toFixed(2)}`, type: 'currency', color: 'text-black' },
                  { label: 'TOTAL CHARGES', value: `₹${totalCharges.toFixed(2)}`, type: 'currency', color: 'text-black' },
                  { label: 'NET SETTLEMENT', value: `₹${netSettlement.toFixed(2)}`, type: 'currency', color: 'text-black' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-lg rounded-lg border border-border/30 shadow-md p-6 text-scale hover:bg-white/15 transition-all" style={{ animationDelay: `${100 + i * 80}ms` }}>
                    <div className="text-xs font-light text-white/80 mb-2 text-fade uppercase" style={{ animationDelay: `${120 + i * 80}ms` }}>{stat.label}</div>
                    <div className={`text-3xl font-light ${stat.color} text-fade`} style={{ animationDelay: `${140 + i * 80}ms` }}>{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Comparison Graphs Section */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Expected vs Actual Deductions */}
                <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-border/30 p-6 text-scale">
                  <h3 className="text-xl font-bold mb-6 text-black uppercase">EXPECTED VS ACTUAL DEDUCTIONS</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-white/90">Expected Deductions</span>
                        <span className="text-sm font-bold text-black">₹{transactions.reduce((sum, t) => sum + t.expectedDeduction, 0).toFixed(2)}</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: '100%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-white/90">Actual Deductions</span>
                        <span className="text-sm font-bold text-black">₹{totalCharges.toFixed(2)}</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${(totalCharges / transactions.reduce((sum, t) => sum + t.expectedDeduction, 0)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-white/20">
                      <div className="flex justify-between">
                        <span className="text-sm text-white/90">Variance</span>
                        <span className={`text-sm font-bold ${Math.abs(totalCharges - transactions.reduce((sum, t) => sum + t.expectedDeduction, 0)) < 0.01 ? 'text-black' : 'text-black'}`}>
                          ₹{Math.abs(totalCharges - transactions.reduce((sum, t) => sum + t.expectedDeduction, 0)).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charge Breakdown */}
                <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-border/30 p-6 text-scale">
                  <h3 className="text-xl font-bold mb-6 text-black uppercase">CHARGE BREAKDOWN</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-white/90">MDR (2%)</span>
                        <span className="text-sm font-bold text-black">₹{totalMDR.toFixed(2)}</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${(totalMDR / totalCharges) * 100}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-white/70 mt-1">{((totalMDR / totalCharges) * 100).toFixed(1)}% of total charges</div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-white/90">GST (18%)</span>
                        <span className="text-sm font-bold text-black">₹{totalGST.toFixed(2)}</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-pink-500 to-pink-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${(totalGST / totalCharges) * 100}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-white/70 mt-1">{((totalGST / totalCharges) * 100).toFixed(1)}% of total charges</div>
                    </div>
                  </div>
                </div>

                {/* Status Distribution */}
                <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-border/30 p-6 text-scale">
                  <h3 className="text-xl font-bold mb-6 text-black uppercase">RECONCILIATION STATUS</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-white/90 flex items-center">
                          <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                          Matched
                        </span>
                        <span className="text-sm font-bold text-black">{matchedCount} ({totalTransactions > 0 ? ((matchedCount / totalTransactions) * 100).toFixed(0) : 0}%)</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${totalTransactions > 0 ? (matchedCount / totalTransactions) * 100 : 0}%` }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-white/90 flex items-center">
                          <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                          Discrepancies
                        </span>
                        <span className="text-sm font-bold text-black">{discrepancyCount} ({totalTransactions > 0 ? ((discrepancyCount / totalTransactions) * 100).toFixed(0) : 0}%)</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${totalTransactions > 0 ? (discrepancyCount / totalTransactions) * 100 : 0}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Settlement Analysis */}
                <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-border/30 p-6 text-scale">
                  <h3 className="text-xl font-bold mb-6 text-black uppercase">SETTLEMENT ANALYSIS</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-sm text-white/90">Gross Revenue</span>
                      <span className="text-lg font-bold text-black">₹{grossAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-sm text-white/90">Total Deductions</span>
                      <span className="text-lg font-bold text-black">-₹{totalCharges.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-lg border border-green-500/30">
                      <span className="text-sm text-white font-semibold">Net Settlement</span>
                      <span className="text-xl font-bold text-black">₹{netSettlement.toFixed(2)}</span>
                    </div>
                    <div className="pt-2 text-center">
                      <div className="text-xs text-white/70">Effective Charge Rate</div>
                      <div className="text-2xl font-bold text-black">{grossAmount > 0 ? ((totalCharges / grossAmount) * 100).toFixed(2) : 0}%</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transactions Table */}
              <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-border/30 shadow-lg overflow-hidden text-scale" style={{ animationDelay: '200ms' }}>
                <div className="p-6 border-b border-border/30">
                  <h3 className="text-2xl font-bold text-black uppercase">TRANSACTION HISTORY</h3>
                  <p className="text-sm text-white/80 mt-1">All transactions are automatically updated in real-time</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-white/5 backdrop-blur-md border-b border-border/30">
                      <tr>
                        <th className="px-6 py-3 text-left font-light text-white/90 uppercase">Date & Time</th>
                        <th className="px-6 py-3 text-left font-light text-white/90 uppercase">Payment ID</th>
                        <th className="px-6 py-3 text-right font-light text-white/90 uppercase">Amount</th>
                        <th className="px-6 py-3 text-right font-light text-white/90 uppercase">Method</th>
                        <th className="px-6 py-3 text-right font-light text-white/90 uppercase">Deduction</th>
                        <th className="px-6 py-3 text-right font-light text-white/90 uppercase">Settlement</th>
                        <th className="px-6 py-3 text-center font-light text-white/90 uppercase">Status</th>
                        <th className="px-6 py-3 text-center font-light text-white/90 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      {transactions.map((transaction, i) => (
                        <tr key={transaction.id} className="hover:bg-white/5 backdrop-blur-md transition text-fade" style={{ animationDelay: `${220 + i * 50}ms` }}>
                          <td className="px-6 py-4 text-white/90">
                            <div className="text-sm">{new Date(transaction.timestamp).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric'
                            })}</div>
                            <div className="text-xs text-white/70">{new Date(transaction.timestamp).toLocaleTimeString('en-IN', {
                              hour: '2-digit',
                              minute: '2-digit',
                              second: '2-digit',
                              hour12: true
                            })}</div>
                          </td>
                          <td className="px-6 py-4 font-mono text-sm text-white/90">{transaction.id.substring(0, 12)}...</td>
                          <td className="px-6 py-4 text-right font-light text-white">₹{transaction.amount.toFixed(2)}</td>
                          <td className="px-6 py-4 text-right capitalize text-white/90">{transaction.method}</td>
                          <td className="px-6 py-4 text-right text-black font-light">₹{transaction.actualDeduction.toFixed(2)}</td>
                          <td className="px-6 py-4 text-right font-light text-black">₹{transaction.actualSettlement.toFixed(2)}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-block px-3 py-1 rounded-full border text-xs font-light ${getStatusColor(transaction.status)}`}>
                              {getStatusIcon(transaction.status)} {transaction.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex gap-2 justify-center">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleViewDetails(transaction)}
                                className="font-light bg-white/10 backdrop-blur-md"
                              >
                                Details
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => downloadTransaction(transaction)}
                                className="font-light bg-white/10 backdrop-blur-md"
                              >
                                <Download className="w-3 h-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Transaction Details Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-3xl bg-white/95 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-light uppercase">TRANSACTION DETAILS</DialogTitle>
          </DialogHeader>
          {selectedTransaction && (
            <div className="space-y-6">
              {/* Transaction Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-sm text-black/60 uppercase">Transaction ID</div>
                  <div className="font-mono text-sm">{selectedTransaction.id}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-black/60 uppercase">Order ID</div>
                  <div className="font-mono text-sm">{selectedTransaction.orderId}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-black/60 uppercase">Timestamp</div>
                  <div className="text-sm">{new Date(selectedTransaction.timestamp).toLocaleString()}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-black/60 uppercase">Payment Method</div>
                  <div className="text-sm capitalize">{selectedTransaction.method}</div>
                </div>
              </div>

              {/* Reconciliation Details */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-bold mb-4 uppercase">RECONCILIATION BREAKDOWN</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Expected */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-bold text-black mb-3 uppercase">Expected Charges</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Payment Amount:</span>
                        <span className="font-semibold">₹{selectedTransaction.amount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>MDR (2%):</span>
                        <span className="font-semibold">₹{selectedTransaction.calculatedMDR.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST (18%):</span>
                        <span className="font-semibold">₹{selectedTransaction.calculatedGST.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-blue-200">
                        <span className="font-bold">Total Deduction:</span>
                        <span className="font-bold">₹{selectedTransaction.expectedDeduction.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold">Expected Settlement:</span>
                        <span className="font-bold text-black">₹{selectedTransaction.expectedSettlement.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actual */}
                  <div className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-bold text-black mb-3 uppercase">Actual Charges</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Payment Amount:</span>
                        <span className="font-semibold">₹{selectedTransaction.amount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Actual Fee:</span>
                        <span className="font-semibold">₹{selectedTransaction.actualFee.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Actual Tax:</span>
                        <span className="font-semibold">₹{selectedTransaction.actualTax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-green-200">
                        <span className="font-bold">Total Deduction:</span>
                        <span className="font-bold">₹{selectedTransaction.actualDeduction.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold">Actual Settlement:</span>
                        <span className="font-bold text-black">₹{selectedTransaction.actualSettlement.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className={`mt-4 p-4 rounded-lg border ${selectedTransaction.status === 'Matched' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold uppercase">Status</div>
                      <div className={`text-lg font-bold ${selectedTransaction.status === 'Matched' ? 'text-black' : 'text-black'}`}>
                        {getStatusIcon(selectedTransaction.status)} {selectedTransaction.status}
                      </div>
                    </div>
                    {selectedTransaction.difference !== 0 && (
                      <div className="text-right">
                        <div className="text-sm text-black/60 uppercase">Variance</div>
                        <div className="text-lg font-bold text-black">₹{Math.abs(selectedTransaction.difference).toFixed(2)}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Download Button */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="uppercase"
                >
                  Close
                </Button>
                <Button
                  onClick={() => downloadTransaction(selectedTransaction)}
                  className="uppercase"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Details
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  )
}

