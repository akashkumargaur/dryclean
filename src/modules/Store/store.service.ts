import prisma from '../../lib/prisma';
import { Store } from '@prisma/client';

export class StoreService {
    // Get all stores
    static async getStores(): Promise<Store[]> {
        return prisma.store.findMany({
            include: {
                customers: {
                    include: {
                        orders: {
                            include: {
                                payments: true, // include all payments of each order
                            },
                        },
                    },
                },
            },
        });
    }


    static async getstoreId(id: string) {
        const storeId = parseInt(id, 10);

        const store = await prisma.store.findUnique({
            where: { id: storeId },
            include: {
                orders: {
                    include: {
                        payments: true,
                        customer: true// include all payments of each order
                    },
                },
            },
        });

        if (!store) return null;

        // ✅ calculate total revenue
        const revenue = store.orders.reduce((sum, order) => {
            const total =
                Number(order.totalAmount || 0) -
                Number(order.discount || 0) +
                Number(order.tax || 0);
            return sum + total;
        }, 0);

        // ✅ calculate total transactions and totalPaid
        const totalTransactions = store.orders.reduce(
            (count, order) => count + order.payments.filter((p) => p.status === "paid").length,
            0
        );

        const totalPaid = store.orders
            .flatMap((order) => order.payments)
            .filter((p) => p.status === "paid")
            .reduce((sum, p) => sum + Number(p.amount), 0);

        return {
            id: store.id,
            name: store.name,
            address: store.address,
            phone: store.phone,
            email: store.email,
            createdAt: store.createdAt,
            revenue,
            totalTransactions,
            totalPaid,
            orders: store.orders, // send all orders + payments to frontend
        };
    }






    // Create new store
    static async createStore(data: { name: string; address?: string }): Promise<Store> {
        return prisma.store.create({

            data: {
                name: data.name,
                address: data.address,
            },
        });
    }

    // Update existing store
    static async updateStore(id: number, data: { name?: string; address?: string }): Promise<Store> {
        return prisma.store.update({
            where: { id },
            data,
        });
    }

    // Delete store
    static async deleteStore(id: number): Promise<Store> {
        return prisma.store.delete({
            where: { id },
        });
    }
}
