import { Request, Response } from 'express';
import { StoreService } from './store.service';

// ✅ Get all stores
export const getStores = async (req: Request, res: Response) => {
    console.log(" this get store Api")

    try {
        const stores = await StoreService.getStores();
        res.json({ ok: true, data: stores });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, message: 'Error fetching stores' });
    }
};

// ✅ Get single store by id
// StoreController.ts
export const getStoreId = async (req: Request, res: Response) => {
    try {
        const store = await StoreService.getstoreId(req.params.id);
        if (!store) {
            return res.status(404).json({ ok: false, message: "Store not found" });
        }
        res.json({ ok: true, data: store });
    } catch (err) {
        res.status(500).json({ ok: false, message: "Server error" });
    }
};





// ✅ Create new store
export const createStore = async (req: Request, res: Response) => {
    try {
        const data = req.body;
        const store = await StoreService.createStore(data);
        res.status(201).json({ ok: true, data: store });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, message: 'Error creating store' });
    }
};

// ✅ Update existing store
export const updateStore = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id, 10);
        const data = req.body;
        const store = await StoreService.updateStore(id, data);
        if (!store) return res.status(404).json({ ok: false, message: 'Store not found' });
        res.json({ ok: true, data: store });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, message: 'Error updating store' });
    }
};

// ✅ Delete store
export const deleteStore = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id, 10);
        const store = await StoreService.deleteStore(id);
        res.json({ ok: true, data: store });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, message: 'Error deleting store' });
    }
};


