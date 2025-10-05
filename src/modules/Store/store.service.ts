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


    // Get single store by id
    static async getstoreId(id: string): Promise<Store | null> {
        return prisma.store.findUnique({
            where: { id: parseInt(id, 10) },
        });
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
