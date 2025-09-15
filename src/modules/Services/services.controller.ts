import { Request, Response } from 'express';
import { ServicesService } from './services.service';

export const getServices = async (req: Request, res: Response) => {
  console.log("Hit The Services Api")
  try {
    const services = await ServicesService.getServices();
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: 'Error getting services' });
  }
};

export const getService = async (req: Request, res: Response) => {
  try {
    const service = await ServicesService.getService(req.params.id);
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: 'Error getting service' });
  }
};

export const createService = async (req: Request, res: Response) => {
  try {
    const newService = await ServicesService.createService(req.body);
    res.status(201).json(newService);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error creating service' });
  }
};

export const updateService = async (req: Request, res: Response) => {
  try {
    const updatedService = await ServicesService.updateService(req.params.id, req.body);
    res.json(updatedService);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error updating service' });
  }
};

export const deleteService = async (req: Request, res: Response) => {
  try {
    await ServicesService.deleteService(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting service' });
  }
};

// GarmentType controllers
export const getGarmentTypes = async (req: Request, res: Response) => {
  try {
    const garmentTypes = await ServicesService.getGarmentTypes();
    res.json(garmentTypes);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error getting garment types' });
  }
};

export const getGarmentType = async (req: Request, res: Response) => {
  try {
    const garmentType = await ServicesService.getGarmentType(req.params.id);
    res.json(garmentType);
  } catch (error) {
    res.status(500).json({ message: 'Error getting garment type' });
  }
};

export const createGarmentType = async (req: Request, res: Response) => {
  try {
    const newGarmentType = await ServicesService.createGarmentType(req.body);
    res.status(201).json(newGarmentType);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error creating garment type' });
  }
};

export const updateGarmentType = async (req: Request, res: Response) => {
  try {
    const updatedGarmentType = await ServicesService.updateGarmentType(req.params.id, req.body);
    res.json(updatedGarmentType);
  } catch (error) {
    res.status(500).json({ message: 'Error updating garment type' });
  }
};

export const deleteGarmentType = async (req: Request, res: Response) => {
  try {
    await ServicesService.deleteGarmentType(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting garment type' });
  }
};