import { Request, Response } from 'express';
import { ServicesService } from './services.service';
import { Console } from 'console';

export const getServices = async (req: Request, res: Response) => {
  console.log("Hit The Services Api")
  try {
    const services = await ServicesService.getServices();
    res.json(services);
  } catch (error) {
    console.error(error)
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
  console.log("✅ Hit The GarmentTypes Api");
  try {
    const garmentTypes = await ServicesService.getGarmentTypes();
    res.json(garmentTypes);
  } catch (error) {
    console.error("❌ GarmentTypes Error:", error);
    res.status(500).json({ message: "Error getting garment types" });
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
  console.log("hit the garments")
  try {
    console.log(req.body)
    const newGarmentType = await ServicesService.createGarmentType(req.body);

    res.status(201).json(newGarmentType);

  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error creating garment type' });
  }
};

export const updateGarmentType = async (req: Request, res: Response) => {
  console.log("thgarments type Api update")
  try {
    const updatedGarmentType = await ServicesService.updateGarmentType(req.params.id, req.body);
    res.json(updatedGarmentType);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error updating garment type' });
  }
};

export const deleteGarmentType = async (req: Request, res: Response) => {
  console.log(" hit the delte Api")
  try {
    await ServicesService.deleteGarmentType(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error deleting garment type' });
  }
};


// Catgery type

export const getcategeroyTypes = async (req: Request, res: Response) => {
  console.log("✅ Hit The categeryTypes Api");
  try {
    const categeroyTypes = await ServicesService.getCategories();
    res.json(categeroyTypes);
  } catch (error) {
    console.error("❌ categeryTypes Error:", error);
    res.status(500).json({ message: "Error getting All " });
  }
};

export const getcategeroyType = async (req: Request, res: Response) => {
  try {
    const getCategorie = await ServicesService.getCategory(req.params.id);
    res.json(getCategorie);
  } catch (error) {
    res.status(500).json({ message: 'Error getting garment type' });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const newCategory = await ServicesService.createCategory(req.body);
    res.status(201).json(newCategory);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error creating garment type' });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const updatedCategory = await ServicesService.updateCategory(req.params.id, req.body);
    res.json(updateCategory);
  } catch (error) {
    res.status(500).json({ message: 'Error updating garment type' });
  }
};


export const deleteCategory = async (req: Request, res: Response) => {
  try {
    await ServicesService.deleteCategory(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting garment type' });
  }
};