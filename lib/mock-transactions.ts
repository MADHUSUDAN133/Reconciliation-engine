export interface Transaction {
  id: string;
  amount: number;
  mdr: number;
  gst: number;
  expectedDeduction: number;
  actualDeduction: number;
  status: 'matched' | 'mismatch';
  date: string;
  paymentMethod: string;
}

export const mockTransactions: Transaction[] = [
  {
    id: 'TXN001',
    amount: 10000,
    mdr: 330,
    gst: 60,
    expectedDeduction: 390,
    actualDeduction: 390,
    status: 'matched',
    date: '2024-02-05',
    paymentMethod: 'Credit Card',
  },
  {
    id: 'TXN002',
    amount: 25000,
    mdr: 825,
    gst: 149,
    expectedDeduction: 974,
    actualDeduction: 1025,
    status: 'mismatch',
    date: '2024-02-05',
    paymentMethod: 'Debit Card',
  },
  {
    id: 'TXN003',
    amount: 15500,
    mdr: 512,
    gst: 92,
    expectedDeduction: 604,
    actualDeduction: 604,
    status: 'matched',
    date: '2024-02-04',
    paymentMethod: 'UPI',
  },
  {
    id: 'TXN004',
    amount: 8750,
    mdr: 289,
    gst: 52,
    expectedDeduction: 341,
    actualDeduction: 310,
    status: 'mismatch',
    date: '2024-02-04',
    paymentMethod: 'Net Banking',
  },
  {
    id: 'TXN005',
    amount: 32000,
    mdr: 1056,
    gst: 190,
    expectedDeduction: 1246,
    actualDeduction: 1246,
    status: 'matched',
    date: '2024-02-03',
    paymentMethod: 'Credit Card',
  },
  {
    id: 'TXN006',
    amount: 18900,
    mdr: 623,
    gst: 112,
    expectedDeduction: 735,
    actualDeduction: 735,
    status: 'matched',
    date: '2024-02-03',
    paymentMethod: 'Wallet',
  },
  {
    id: 'TXN007',
    amount: 45000,
    mdr: 1485,
    gst: 268,
    expectedDeduction: 1753,
    actualDeduction: 1810,
    status: 'mismatch',
    date: '2024-02-02',
    paymentMethod: 'Bank Transfer',
  },
  {
    id: 'TXN008',
    amount: 12500,
    mdr: 412,
    gst: 74,
    expectedDeduction: 486,
    actualDeduction: 486,
    status: 'matched',
    date: '2024-02-02',
    paymentMethod: 'Credit Card',
  },
];

export function calculateStats(transactions: Transaction[]) {
  const total = transactions.reduce((sum, txn) => sum + txn.amount, 0);
  const totalMatched = transactions.filter((txn) => txn.status === 'matched').length;
  const totalMismatches = transactions.filter((txn) => txn.status === 'mismatch').length;
  const totalDiscrepancy = transactions.reduce((sum, txn) => {
    const diff = txn.actualDeduction - txn.expectedDeduction;
    return sum + (diff > 0 ? diff : 0);
  }, 0);

  return {
    total,
    totalMatched,
    totalMismatches,
    matchRate: ((totalMatched / transactions.length) * 100).toFixed(2),
    totalDiscrepancy,
  };
}
