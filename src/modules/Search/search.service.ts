import prisma from '../../lib/prisma';
import { Customer } from '@prisma/client';
import { OrderStatus } from "@prisma/client";
import { UserRole } from "@prisma/client";
import { User } from "@prisma/client";


export interface SearchQuery {
  orderId?: string | number;
  customerId?: string | number;
  customerName?: string;
  status?: string;
  paymentStatus?: string;
  channel?: string;
  startDate?: string;
  endDate?: string;
  userRole: string;
  userName: string;
  // add more fields here if you need (promo, transportType, tags, etc.)
}

export class SearchService {
  static async searchCustomers(query: any, storeId: number) {
    const { name, phone, email } = query;

    const where: any = {
      storeId, // ✅ only fetch customers from the same store
      OR: [],
    };

    if (name) {
      where.OR.push({
        fullName: { contains: name, mode: 'insensitive' },
      });
    }

    if (phone) {
      where.OR.push({
        phoneNumber: { contains: phone },
      });
    }

    if (email) {
      where.OR.push({
        email: { contains: email, mode: 'insensitive' },
      });
    }

    return prisma.customer.findMany({
      where: where.OR.length > 0 ? where : { storeId },
    });
  }



  static async searchOrders(query: SearchQuery): Promise<any[]> {
    const where: any = {};

    // ----------- Order ID -----------
    if (query.orderId) {
      const id = typeof query.orderId === "string" ? parseInt(query.orderId, 10) : query.orderId;
      if (!Number.isNaN(id)) where.id = id;
    }

    // ----------- Customer filter -----------
    // ----------- Customer filter -----------
    if (query.customerId) {
      const cid = typeof query.customerId === "string" ? parseInt(query.customerId, 10) : query.customerId;
      if (!Number.isNaN(cid)) where.customerId = cid;
    } else if (query.customerName) {
      where.customer = {
        OR: [
          { fullName: { contains: query.customerName, mode: "insensitive" } },
          { phoneNumber: { contains: query.customerName } }
        ]
      };
    }

    // ----------- User filter -----------
    //  if (query.userId) {
    //   const uid = typeof query.userId === "string" ? parseInt(query.userId, 10) : query.userId;
    //   if (!Number.isNaN(uid)) where.userId = uid;
    // }

    if (query.userRole) {
      where.user = { ...where.user, role: query.userRole };
    }

    if (query.userName) {
      where.user = {
        ...where.user,
        fullName: { contains: query.userName, mode: "insensitive" }
      };
    }


    // ----------- Status filter -----------
    const statusMap: Record<string, OrderStatus[]> = {
      pending: ["in_process"],
      completed: ["completed"],
      cancelled: ["cancelled"],
    };
    if (query.status) {
      const statuses = statusMap[query.status.toLowerCase()];
      if (statuses) where.status = { in: statuses };
    }

    // ----------- Payment status filter -----------
    if (query.paymentStatus) {
      switch (query.paymentStatus.toLowerCase()) {
        case "paid":
          where.payments = { some: { status: "paid" } };
          break;
        case "unpaid":
          where.payments = { none: { status: "paid" } };
          break;
      }
    }

    // ----------- Channel filter -----------
    if (query.channel) {
      where.channel = query.channel;
    }

    // ----------- Date filters -----------
    if (query.startDate || query.endDate) {
      where.createdAt = {};
      if (query.startDate) {
        const s = new Date(query.startDate);
        if (!Number.isNaN(s.getTime())) where.createdAt.gte = s;
      }
      if (query.endDate) {
        const e = new Date(query.endDate);
        if (!Number.isNaN(e.getTime())) where.createdAt.lte = e;
      }
      if (Object.keys(where.createdAt).length === 0) delete where.createdAt;
    }

    // ----------- If no filters, return empty -----------
    if (Object.keys(where).length === 0) return [];

    // ----------- Run Prisma query -----------
    return prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        customer: true,
        user: true,
        payments: true,
        orderItems: {
          include: {
            garmentType: {
              include: { service: true },
            },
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




  static async searchPayments(query: any): Promise<any[]> {
    const where: any = {};

    // --------- Payment type / status -----------
    if (query.paymentType) {
      switch (query.paymentType.toLowerCase()) {
        case "received":
          where.status = "paid";
          break;
        case "made":
          where.status = "pending";
          break;
        case "adjustment":
          where.status = "adjustment";
          break;
      }
    }// --------- Payment status filter ----------
    if (query.paymentStatus) {
      const status = query.paymentStatus.toLowerCase();
      where.status = status; // "paid", "pending", "failed"
    }


    // --------- Payment method ----------
    if (query.paymentSpecificType) {
      where.paymentMethod = query.paymentSpecificType;
    }

    // --------- Payment against ----------
    if (query.paymentAgainst) {
      where.paymentAgainst = query.paymentAgainst; // e.g., "order" or "invoice"
    }

    // --------- Collected by ----------
    if (query.collectedBy) {
      where.collectedBy = { contains: query.collectedBy, mode: "insensitive" };
    }

    // --------- Dates ----------
    if (query.dateFrom || query.dateTo) {
      where.createdAt = {};
      if (query.dateFrom) {
        const d1 = new Date(query.dateFrom);
        if (!Number.isNaN(d1.getTime())) where.createdAt.gte = d1;
      }
      if (query.dateTo) {
        const d2 = new Date(query.dateTo);
        if (!Number.isNaN(d2.getTime())) where.createdAt.lte = d2;
      }
    }

    // --------- Order filters inside payment ----------
    if (query.orderId) {
      where.orderId = parseInt(query.orderId, 10);
    }

    if (query.customerName) {
      where.order = {
        customer: {
          OR: [
            { fullName: { contains: query.customerName, mode: "insensitive" } },
            { phoneNumber: { contains: query.customerName } },
          ],
        },
      };
    }

    // --------- Run Prisma query ----------
    return prisma.payment.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        order: {
          include: {
            customer: true,
            user: true,
          },
        },
      },
    });
  }

}