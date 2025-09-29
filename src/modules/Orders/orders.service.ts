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
        orderItems: { include: { garmentType: true } },
        payments: true,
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
        store: true,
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
    const { customerId, userId, storeId, items } = data;

    const orderItemsData = await Promise.all(
      items.map(async (item: any) => {
        const garmentType = await prisma.garmentType.findUnique({
          where: { id: Number(item.garmentTypeId) },
        });

        // handle both Decimal and Number
        const priceAtOrderTime = garmentType
          ? Number(garmentType.price)
          : Number(item.price);

        return {
          garmentTypeId: Number(item.garmentTypeId),
          quantity: Number(item.quantity),
          priceAtOrderTime,
        };
      })
    );

    const totalAmount = orderItemsData.reduce(
      (acc, item) =>
        acc + Number(item.priceAtOrderTime) * Number(item.quantity),
      0
    );

    return prisma.order.create({
      data: {
        customerId,
        userId,
        totalAmount,
        storeId, // default for now
        status: "in_process",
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


  // static async deleteOrder(id:string):Promise<Order |null> {
  //   return prisma.order.delete(id)

  // }
  static async deleteAllOrders(): Promise<number> {
    const result = await prisma.order.deleteMany({});
    // result.count me deleted records ka number aayega
    return result.count;
  }
}