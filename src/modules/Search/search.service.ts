import prisma from '../../lib/prisma';
import { Customer } from '@prisma/client';

export class SearchService {
  static async searchCustomers(query: any, storeId: number): Promise<Customer[]> {
    const { name, phone, email } = query;

    const where: any = {
      storeId,   // ✅ Filter by storeId
      OR: [],
    };

    if (name) {
      where.OR.push({
        fullName: {
          contains: name,
          mode: 'insensitive',
        },
      });
    }

    if (phone) {
      where.OR.push({
        phoneNumber: {
          contains: phone,
        },
      });
    }

    if (email) {
      where.OR.push({
        email: {
          contains: email,
          mode: 'insensitive',
        },
      });
    }

    return prisma.customer.findMany({
      where: where.OR.length > 0 ? where : { storeId }, // agar koi search nahi to bhi storeId filter
    });
  }
  static async searchOrders(query: any): Promise<any[]> {
    const { customerId, status, startDate, endDate, orderId } = query;

    const where: any = {};

    if (orderId) {
      where.id = parseInt(orderId, 10);
    }

    if (customerId) {
      where.customerId = parseInt(customerId, 10);
    }

    if (status) {
      where.status = status;
    }

    if (startDate && endDate) {
      where.createdAt = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };
    }

    return prisma.order.findMany({
      where,
      include: {
        customer: true,
        user: true,
        orderItems: {
          include: {
            garmentType: true,
          },
        },
      },
    });
  }

  static async searchInvoices(query: any): Promise<any[]> {
    const { status, startDate, endDate, paymentMethod } = query;

    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (paymentMethod) {
      where.paymentMethod = paymentMethod;
    }

    if (startDate && endDate) {
      where.createdAt = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };
    }

    return prisma.payment.findMany({
      where,
      include: {
        order: {
          include: {
            customer: true,
          },
        },
      },
    });
  }

  static async searchExpenses(query: any): Promise<any[]> {
    const { startDate, endDate } = query;

    const where: any = {};

    if (startDate && endDate) {
      where.expenseDate = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };
    }

    return prisma.expense.findMany({
      where,
    });
  }
}