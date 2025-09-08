import prisma from '../../lib/prisma';
import { Service } from '@prisma/client';
import { GarmentType } from '@prisma/client';

export class ServicesService {
  static async getServices(): Promise<Service[]> {
    return prisma.service.findMany();
  }

  static async getService(id: string): Promise<Service | null> {
    return prisma.service.findUnique({
      where: { id: parseInt(id, 10) },
    });
  }

  static async createService(data: any): Promise<Service> {
    return prisma.service.create({
      data,
    });
  }

  static async updateService(id: string, data: any): Promise<Service | null> {
    return prisma.service.update({
      where: { id: parseInt(id, 10) },
      data,
    });
  }

  static async deleteService(id: string): Promise<Service | null> {
    return prisma.service.delete({
      where: { id: parseInt(id, 10) },
    });
  }

  // GarmentType methods
  static async getGarmentTypes(): Promise<GarmentType[]> {
    return prisma.garmentType.findMany();
  }

  static async getGarmentType(id: string): Promise<GarmentType | null> {
    return prisma.garmentType.findUnique({
      where: { id: parseInt(id, 10) },
    });
  }

  static async createGarmentType(data: any): Promise<GarmentType> {
    return prisma.garmentType.create({
      data,
    });
  }

  static async updateGarmentType(id: string, data: any): Promise<GarmentType | null> {
    return prisma.garmentType.update({
      where: { id: parseInt(id, 10) },
      data,
    });
  }

  static async deleteGarmentType(id: string): Promise<GarmentType | null> {
    return prisma.garmentType.delete({
      where: { id: parseInt(id, 10) },
    });
  }
}