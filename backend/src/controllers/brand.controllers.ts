import  type { Request, Response } from "express";
import { Brand, Product } from "../models/index.ts";

export class BrandController {
    public async getBrands(req:Request, res: Response) {
    try {
        const limit = Number(req.query.limit ?? 10);
        const page = Number(req.query.page ?? 1);
        const offset = (page - 1) * limit;
        
        if (limit <= 0 || page <= 0) {
            return res.status(400).json({ message: "Invalid parameters" });
        }
        const products = await Brand.findAll({ limit, offset });
        const count = await Brand.count();
        
        res.status(200).json({
            data: products,
            page,
            limit,
            count
        });

    } catch (error) {
        res.status(500).json({ message: "internal server error" });
        }
    }

    public async createBrand(req: Request, res: Response) {
        try {
            const brand = await Brand.create(req.body);
            const name = brand.name;
            const description = brand.description;
            const id = brand.id;

            if (!name || !description || !id) {
                return res.status(400).json({ message: "Missing required fields" });
            }

            if (typeof name !== "string" || typeof description !== "string" || typeof id !== "number") {
                return res.status(400).json({ message: "Invalid data types" });
            }

            res.status(201).json({ message: "brand created", brand, name, description, id});
        } catch (error) {
            res.status(500).json({ message: "internal server error" });
        }
    }

}
