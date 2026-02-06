import { NextRequest, NextResponse } from 'next/server'

// In-memory storage (resets on server restart)
const transactionsStore: any[] = []

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({
      success: true,
      transactions: transactionsStore,
      count: transactionsStore.length,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch transactions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const transaction = await request.json()
    transactionsStore.push(transaction)

    return NextResponse.json({
      success: true,
      transaction,
      transactions: transactionsStore,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to save transaction' },
      { status: 500 }
    )
  }
}
