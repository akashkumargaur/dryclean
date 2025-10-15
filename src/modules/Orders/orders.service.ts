import prisma from '../../lib/prisma';
import { Order, OrderStatus } from '@prisma/client';

export class OrderService {
  // OrdersService.ts (ya jo file aap use kar rahe ho)
  static async getOrdersByStore(storeId: number) {
    return prisma.order.findMany({
      where: { storeId },
      orderBy: { createdAt: 'desc' },
      include: {
        customer: true,
        user: true,
        payments: true,
        orderItems: {
          include: {
            garmentType: {
              include: {
                service: true, // ✅ include service here // service name mil jayega
                category: true


              },
            },
          },
        },
      },
    });
  }

  // saare stores ke orders
  static async getOrdersAllStores() {
    return prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        customer: true,
        user: true,
        orderItems: { include: { garmentType: true } },
        Store: true,
        payments: true,
      },
    });
  }



  static async getOrder(id: string): Promise<Order | null> {
    return prisma.order.findUnique({
      where: { id: parseInt(id, 10) },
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

  static async createOrder(data: any): Promise<Order> {
    const { customerId, userId, storeId, items, payments = [], status, discount, tax } = data;

    const orderItemsData = items.map((item: any) => ({
      garmentTypeId: Number(item.garmentTypeId),
      quantity: Number(item.qty || item.quantity),
      priceAtOrderTime: Number(item.price),
    }));

    // Use frontend total if provided
    const totalAmount = orderItemsData.reduce(
      (acc: number, item: { priceAtOrderTime: number; quantity: number }) =>
        acc + item.priceAtOrderTime * item.quantity,
      0
    );


    return prisma.order.create({
      data: {
        customerId,
        userId,
        storeId,
        totalAmount,
        discount,
        tax,
        status: status || "in_process",
        orderItems: { create: orderItemsData },
        payments: payments.length
          ? {
            create: payments.map((p: { method: string; amount: number; status: string; reference?: string | null }) => ({
              method: p.method,
              amount: p.amount,
              status: p.status,
              reference: p.reference || null,
            }))

          }
          : undefined,
      },
      include: {
        customer: true,
        user: true,
        payments: true,
        orderItems: true,

      },
    });
  }

  static async updateOrder(id: string, data: any): Promise<Order | null> {
    const orderId = parseInt(id, 10);

    // 1️⃣ Prepare orderItems update only if they exist
    const updatedItems = data.orderItems?.map((item: any) => ({
      where: { id: item.id },
      data: {
        quantity: item.qty,
        priceAtOrderTime: item.priceAtOrderTime,
      },
    }));

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: {
        status: data.status,
        ...(updatedItems ? { orderItems: { update: updatedItems } } : {}),
        ...(data.totalAmount !== undefined ? { totalAmount: data.totalAmount } : {}),
      },
      include: { orderItems: true, payments: true },
    });

    // 2️⃣ Update all payments only if totalAmount is provided
    if (data.totalAmount !== undefined) {
      await prisma.payment.updateMany({
        where: { orderId },
        data: { amount: data.totalAmount },
      });
    }

    return updatedOrder;
  }

  static async cancelOrder(id: string): Promise<Order | null> {
    return prisma.order.update({
      where: { id: parseInt(id, 10) },
      data: {
        status: OrderStatus.cancelled,
      },
    });
  }


  // static async deleteOrder(id:string):Promise<Order |null> {
  //   return prisma.order.delete(id)

  // }
  static async deleteAllOrders(): Promise<number> {
    const result = await prisma.order.deleteMany({});
    // result.count me deleted records ka number aayega
    return result.count;
  }
}