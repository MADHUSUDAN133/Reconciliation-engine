# Razorpay Payment Reconciliation Demo

A comprehensive payment reconciliation application that demonstrates how to verify Razorpay payment deductions, detect discrepancies, and provide transparent charge explanations.

## Features

- **Payment Processing**: Integrate Razorpay for secure payment collection
- **Transaction Reconciliation**: Automatic comparison of expected vs actual deductions
- **Charge Breakdown**: Detailed MDR and GST calculations for each transaction
- **Mismatch Detection**: Identify and highlight discrepancies
- **Dashboard Analytics**: View transaction history, patterns, and reconciliation stats
- **Animated UI**: Smooth text animations and interactive elements throughout

## Tech Stack

- **Framework**: Next.js 15+ with App Router
- **Styling**: Tailwind CSS v4 with custom animations
- **Font**: Lora (serif) for elegant typography
- **Payment Gateway**: Razorpay
- **API**: Next.js API routes

## Setup Instructions

### 1. Environment Variables

Add the following environment variables to your `.env.local`:

```env
RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_test_key_id
```

**How to get Razorpay Keys:**
1. Go to https://dashboard.razorpay.com
2. Navigate to Settings → API Keys
3. Copy your Test Key ID and Test Key Secret
4. Add them to your environment variables

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Run the Application

```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000/reconciliation` to access the app.

## Application Structure

### Pages

- **`/reconciliation`** - Home page with app overview and CTA
- **`/reconciliation/pay`** - Payment page with Razorpay integration
- **`/reconciliation/success`** - Payment success confirmation
- **`/reconciliation/dashboard`** - Transaction reconciliation dashboard

### API Routes

- **`/api/reconciliation/create-order`** - Creates a Razorpay order
- **`/api/reconciliation/verify-payment`** - Verifies payment after transaction
- **`/api/reconciliation/transactions`** - Fetches transaction history

### Components

- **`TransactionDetails`** - Modal showing detailed transaction information
- **`SuccessContent`** - Payment success page content

## Key Features Explained

### 1. Payment Initiation

Users enter transaction details on the payment page and initiate payment through Razorpay's checkout.

**File:** `/app/reconciliation/pay/page.tsx`

### 2. Order Creation

When a user initiates payment, the app creates a Razorpay order on the backend.

**File:** `/app/api/reconciliation/create-order/route.ts`

### 3. Payment Processing

After successful payment, Razorpay redirects to the success page with order and payment IDs.

**File:** `/app/reconciliation/success/page.tsx`

### 4. Reconciliation

The dashboard automatically calculates expected vs actual deductions:
- **Expected**: Based on MDR (3.3%) + GST (18%)
- **Actual**: From Razorpay settlement data
- **Status**: Marked as "Matched" or "Mismatch"

**File:** `/app/reconciliation/dashboard/page.tsx`

## Mock Data

The app includes mock transaction data for demonstration:
- 8 sample transactions with varying amounts
- Mix of matched and mismatched deductions
- Different payment methods (Credit Card, UPI, Net Banking, etc.)

**File:** `/lib/mock-transactions.ts`

## Styling

The application features:
- **Light Theme**: Clean white backgrounds with dark text
- **Text Animations**: Fade, slide, scale, and glow effects
- **Professional Colors**: Blue primary, warm accents
- **Responsive Design**: Mobile-first approach with Tailwind

## Usage Flow

1. **Home Page** (`/reconciliation`)
   - Overview of payment reconciliation features
   - CTA to start making payments

2. **Payment Page** (`/reconciliation/pay`)
   - Enter transaction amount
   - Click "Pay with Razorpay"
   - Complete payment in Razorpay checkout

3. **Success Page** (`/reconciliation/success`)
   - Confirm payment details
   - View next steps
   - Option to view dashboard

4. **Dashboard** (`/reconciliation/dashboard`)
   - View all transactions
   - See reconciliation stats
   - Click transactions for detailed breakdown
   - Filter and search capabilities

## Testing with Razorpay Test Mode

Use these test card details:

- **Card**: 4111 1111 1111 1111
- **Expiry**: Any future date (e.g., 12/25)
- **CVV**: Any 3 digits (e.g., 123)

## API Response Examples

### Create Order Response

```json
{
  "id": "order_1Ao00000000001",
  "entity": "order",
  "amount": 500000,
  "amount_paid": 0,
  "amount_due": 500000,
  "currency": "INR",
  "receipt": "receipt#1",
  "status": "created",
  "attempts": 0,
  "notes": [],
  "created_at": 1234567890
}
```

### Verify Payment Response

```json
{
  "success": true,
  "paymentId": "pay_1Ao00000000001",
  "orderId": "order_1Ao00000000001",
  "amount": 500000,
  "currency": "INR"
}
```

## Performance Tips

- All text animations use CSS for smooth 60fps performance
- Lazy loading for images and components
- Optimized Razorpay script loading
- Minimal re-renders with React hooks

## Troubleshooting

### Payment Not Processing

- Verify Razorpay keys are correctly set in environment variables
- Ensure you're using test mode credentials
- Check browser console for Razorpay script errors

### Dashboard Not Loading

- Mock data is hardcoded for demo purposes
- Check that `/lib/mock-transactions.ts` is properly imported
- Verify all API routes are accessible

### Animations Not Working

- Ensure Tailwind CSS is properly configured
- Check that custom animation classes in `globals.css` are present
- Clear browser cache if styles don't update

## Future Enhancements

- Real database integration for persistent storage
- Actual Razorpay webhook integration for real-time updates
- Advanced filtering and search
- CSV export for reconciliation reports
- Multi-currency support
- Detailed analytics dashboards

## Support

For questions or issues with Razorpay integration, visit:
- https://razorpay.com/docs/api/
- https://razorpay.com/developers/

## License

This is a demonstration app for educational purposes.
