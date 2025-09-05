import prisma from '../../lib/prisma';
import { Coupon } from '@prisma/client';

export class AdminService {
  static async getCoupons(): Promise<Coupon[]> {
    return prisma.coupon.findMany();
  }

  static async createCoupon(data: any): Promise<Coupon> {
    return prisma.coupon.create({
      data: {
        code: data.code,
        discountPercentage: data.discountPercentage,
        maxDiscountAmount: data.maxDiscountAmount,
        validFrom: new Date(data.validFrom),
        validUntil: new Date(data.validUntil),
        isActive: data.isActive,
      },
    });
  }

  static async updateCoupon(id: string, data: any): Promise<Coupon | null> {
    return prisma.coupon.update({
      where: { id: parseInt(id, 10) },
      data: {
        code: data.code,
        discountPercentage: data.discountPercentage,
        maxDiscountAmount: data.maxDiscountAmount,
        validFrom: data.validFrom ? new Date(data.validFrom) : undefined,
        validUntil: data.validUntil ? new Date(data.validUntil) : undefined,
        isActive: data.isActive,
      },
    });
  }

  static async deleteCoupon(id: string): Promise<Coupon | null> {
    // Deactivating instead of deleting
    return prisma.coupon.update({
      where: { id: parseInt(id, 10) },
      data: { isActive: false },
    });
  }

  static async getActivityLogs(): Promise<any[]> {
    return prisma.activityLog.findMany({
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  static async getBusinessSummary(): Promise<any> {
    const totalRevenue = await prisma.payment.aggregate({
      _sum: {
        amount: true,
      },
      where: {
        status: 'paid',
      },
    });

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const newCustomers = await prisma.customer.count({
      where: {
        createdAt: {
          gte: thirtyDaysAgo,
        },
      },
    });

    return {
      totalRevenue: totalRevenue._sum.amount || 0,
      newCustomers,
    };
  }
}