import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { fromUserId, toUserId, amount, message } = await req.json();

    if (!fromUserId || !toUserId || !amount || amount <= 0) {
      return NextResponse.json({ error: 'Invalid parameters' }, { status: 400 });
    }

    if (message && message.length > 216) {
      return NextResponse.json({ error: 'Message too long (max 216 chars)' }, { status: 400 });
    }

    const FEE_RATE = 0.05;
    const fee = amount * FEE_RATE;
    const netAmount = amount - fee;

    const result = await prisma.$transaction(async (tx) => {
      // 1. Get sender and check balance
      const sender = await tx.user.findUnique({
        where: { id: fromUserId },
        select: { iizeBalance: true },
      });

      if (!sender) throw new Error('Sender not found');
      if (sender.iizeBalance < amount) {
        throw new Error('Insufficient IIZE balance');
      }

      // 2. Deduct from sender
      const updatedSender = await tx.user.update({
        where: { id: fromUserId },
        data: {
          iizeBalance: { decrement: amount },
        },
      });

      // 3. Add to receiver
      const updatedReceiver = await tx.user.update({
        where: { id: toUserId },
        data: {
          iizeBalance: { increment: netAmount },
        },
      });

      // 4. Create transaction record
      const transaction = await tx.transaction.create({
        data: {
          fromUserId,
          toUserId,
          amount,
          fee,
          message,
          type: 'TRANSFER',
        },
      });

      return { transaction, senderBalance: updatedSender.iizeBalance };
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Transfer error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 400 }
    );
  }
}
