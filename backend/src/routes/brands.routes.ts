import { BrandController } from './../controllers/brand.controllers';
import { Router } from "express";
import { paginationValidator } from "../validators/pagination.ts";
import { createBrandValidator, updateBrandValidator, brandIdValidator } from "../validators/brand.ts";
import { validate } from "../middlewares/validateData.ts";

const brandController = new BrandController();

export class BrandRoutes {
    static get router(): Router {
        const router = Router();
        router.get('/', paginationValidator, validate, brandController.getBrands);
        router.post('/', createBrandValidator, validate, brandController.createBrand);
        router.put('/:id', brandIdValidator, updateBrandValidator, validate);
        return router;
    }
}