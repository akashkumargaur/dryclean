import prisma from '../../lib/prisma';
import { Payment } from '@prisma/client';
import { Expense } from '@prisma/client';

export class AccountsService {
  static async getPayments(): Promise<Payment[]> {
    return prisma.payment.findMany({
      include: { order: true }, // order info bhi chahiye frontend me
    });
  }


  static async getPayment(id: string): Promise<Payment | null> {
    return prisma.payment.findUnique({
      where: { id: parseInt(id, 10) },
    });
  }

  static async createPayment(data: any): Promise<Payment> {
    return prisma.payment.create({
      data,
    });
  }

  static async updatePayment(id: string, data: any): Promise<Payment | null> {
    return prisma.payment.update({
      where: { id: parseInt(id, 10) },
      data,
    });
  }

  static async deletePayment(id: string): Promise<Payment | null> {
    return prisma.payment.delete({
      where: { id: parseInt(id, 10) },
    });
  }

  // Expense methods
  static async getExpensesByStore(storeId: number): Promise<Expense[]> {
    return prisma.expense.findMany({
      where: { storeId },
      orderBy: { expenseDate: 'desc' },
    });
  }

  static async getExpense(id: string): Promise<Expense | null> {
    return prisma.expense.findUnique({
      where: { id: parseInt(id, 10) },
    });
  }

  static async createExpense(data: {
    description: string;
    amount: number;
    expenseDate: string | Date;
    // staff?: string;
    // vendor?: string;
    // mode?: string;
    storeId: number;
  }): Promise<Expense> {
    return prisma.expense.create({
      data: {
        description: data.description,
        amount: data.amount,
        expenseDate: new Date(data.expenseDate),
        // staff: data.staff ?? null,      // optional, null if undefined
        // vendor: data.vendor ?? null,    // optional
        // mode: data.mode ?? 'Cash',      // default to 'Cash' if undefined
        storeId: data.storeId,
      },
    });
  }

  static async updateExpense(id: string, data: any): Promise<Expense | null> {
    return prisma.expense.update({
      where: { id: parseInt(id, 10) },
      data: {
        ...data,
        expenseDate: data.expenseDate ? new Date(data.expenseDate) : undefined,
      },
    });
  }

  static async deleteExpense(id: string): Promise<Expense | null> {
    return prisma.expense.delete({
      where: { id: parseInt(id, 10) },
    });
  }
}