'use client';

import { Transaction } from '@/lib/mock-transactions';

interface TransactionDetailsProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export function TransactionDetails({ transaction, onClose }: TransactionDetailsProps) {
  if (!transaction) return null;

  const variance = transaction.actualDeduction - transaction.expectedDeduction;
  const variancePercentage = ((variance / transaction.expectedDeduction) * 100).toFixed(2);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 text-scale">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-light uppercase text-foreground text-fade">
            Transaction Details
          </h2>
          <button
            onClick={onClose}
            className="text-2xl text-foreground/60 hover:text-foreground transition"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">
          {/* Transaction ID */}
          <div className="border-b border-border pb-4 text-fade" style={{ animationDelay: '100ms' }}>
            <p className="text-sm text-foreground/60 font-mono mb-1">Transaction ID</p>
            <p className="text-xl font-light text-foreground">{transaction.id}</p>
          </div>

          {/* Amount and Method */}
          <div className="grid grid-cols-2 gap-6 text-fade" style={{ animationDelay: '150ms' }}>
            <div className="border-b border-border pb-4">
              <p className="text-sm text-foreground/60 font-mono mb-1">Transaction Amount</p>
              <p className="text-xl font-light text-foreground">₹{transaction.amount.toLocaleString()}</p>
            </div>
            <div className="border-b border-border pb-4">
              <p className="text-sm text-foreground/60 font-mono mb-1">Payment Method</p>
              <p className="text-xl font-light text-foreground">{transaction.paymentMethod}</p>
            </div>
          </div>

          {/* Charge Breakdown */}
          <div className="rounded-lg border border-border/30 bg-slate-50 p-6 text-fade" style={{ animationDelay: '200ms' }}>
            <h3 className="font-light text-lg uppercase mb-4 text-foreground">Charge Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-foreground/80">MDR (3.3%)</span>
                <span className="font-mono text-foreground">₹{transaction.mdr}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground/80">GST (18%)</span>
                <span className="font-mono text-foreground">₹{transaction.gst}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between items-center font-light">
                <span className="text-foreground">Total Expected</span>
                <span className="font-mono text-lg text-foreground">₹{transaction.expectedDeduction}</span>
              </div>
            </div>
          </div>

          {/* Reconciliation */}
          <div className="rounded-lg border border-border/30 bg-blue-50 p-6 text-fade" style={{ animationDelay: '250ms' }}>
            <h3 className="font-light text-lg uppercase mb-4 text-foreground">Reconciliation</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-foreground/80">Expected Deduction</span>
                <span className="font-mono text-foreground">₹{transaction.expectedDeduction}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground/80">Actual Deduction</span>
                <span className="font-mono text-foreground">₹{transaction.actualDeduction}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between items-center">
                <span className="font-light text-foreground">Variance</span>
                <span className={`font-mono font-light text-lg ${variance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {variance > 0 ? '+' : ''} ₹{variance} ({variancePercentage}%)
                </span>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="text-fade" style={{ animationDelay: '300ms' }}>
            <span
              className={`inline-block px-4 py-2 rounded-full font-mono text-sm font-light ${
                transaction.status === 'matched'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {transaction.status === 'matched' ? 'Matched' : 'Mismatch Detected'}
            </span>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="mt-8 w-full py-3 bg-primary text-white rounded-lg font-light uppercase hover:bg-primary/90 transition text-fade"
          style={{ animationDelay: '350ms' }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
