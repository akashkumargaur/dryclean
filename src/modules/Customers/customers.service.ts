import prisma from '../../lib/prisma';
import { Customer } from '@prisma/client';

export class CustomerService {
  static async getCustomers(storeId: number): Promise<Customer[]> {
    return prisma.customer.findMany({
      where: { storeId }, // ✅ storeId parameter se aa raha hai
      include: {
        orders: {
          include: {
            payments: true,
            Store: true,
          },
        },
      },
    });
  }


  static async getCustomer(id: string): Promise<Customer | null> {
    return prisma.customer.findUnique({
      where: { id: parseInt(id, 10) },
    });
  }

  static async createCustomer(data: any): Promise<Customer> {
    return prisma.customer.create({
      data: {
        fullName: data.fullName,
        phoneNumber: data.phoneNumber,
        email: data.email,
        address: data.address,
        storeId: data.storeId,
      },
    });
  }



  static async updateCustomer(id: string, data: any): Promise<Customer | null> {
    return prisma.customer.update({
      where: { id: parseInt(id, 10) },
      data,
    });
  }

  static async deleteCustomer(id: string): Promise<Customer | null> {
    return prisma.customer.delete({
      where: { id: parseInt(id, 10) },
    });
  }
}