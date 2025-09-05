import prisma from '../../lib/prisma';
import { Order, OrderStatus } from '@prisma/client';

export class OrderService {
  static async getOrders(): Promise<Order[]> {
    return prisma.order.findMany({
      include: {
        customer: true,
        user: true,
        orderItems: true,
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
    const { customerId, userId, items } = data;

    const orderItemsData = await Promise.all(
      items.map(async (item: any) => {
        const garmentType = await prisma.garmentType.findUnique({ where: { id: item.garmentTypeId } });
        const priceAtOrderTime = garmentType ? garmentType.price : 0;
        return {
          garmentTypeId: item.garmentTypeId,
          quantity: item.quantity,
          priceAtOrderTime,
        };
      })
    );

    const totalAmount = orderItemsData.reduce((acc, item) => acc + item.priceAtOrderTime.toNumber() * item.quantity, 0);

    return prisma.order.create({
      data: {
        customerId,
        userId,
        totalAmount,
        orderItems: {
          create: orderItemsData,
        },
      },
      include: {
        orderItems: true,
      },
    });
  }

  static async updateOrder(id: string, data: any): Promise<Order | null> {
    return prisma.order.update({
      where: { id: parseInt(id, 10) },
      data: {
        status: data.status,
      },
    });
  }

  static async cancelOrder(id: string): Promise<Order | null> {
    return prisma.order.update({
      where: { id: parseInt(id, 10) },
      data: {
        status: OrderStatus.cancelled,
      },
    });
  }
}