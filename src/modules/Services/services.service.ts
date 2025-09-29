import prisma from '../../lib/prisma';
import { Category, Service, GarmentType } from '@prisma/client';


export class ServicesService {
  static async getServices(): Promise<Service[]> {
    return prisma.service.findMany({
      include: {
        garmentTypes: {
          include: { category: true } // agar category bhi chahiye
        }
      }
    });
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
  static async getGarmentTypes() {
    return prisma.garmentType.findMany({
      include: {
        category: true,  // ye automatically category object fetch karega
        // optional, agar service info bhi chahiye
      },
    });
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



  // // Categeroy Type
  static async getCategories(): Promise<Category[]> {
    return prisma.category.findMany({
      include: { garmentTypes: true }, // agar related garments bhi chahiye
    });
  }

  static async getCategory(id: string): Promise<Category | null> {
    return prisma.category.findUnique({
      where: { id: parseInt(id, 10) },
      include: { garmentTypes: true },
    });
  }

  static async createCategory(data: any): Promise<Category> {
    return prisma.category.create({ data });
  }

  static async updateCategory(id: string, data: any): Promise<Category | null> {
    return prisma.category.update({
      where: { id: parseInt(id, 10) },
      data,
    });
  }

  static async deleteCategory(id: string): Promise<Category | null> {
    return prisma.category.delete({
      where: { id: parseInt(id, 10) },
    });
  }

}


