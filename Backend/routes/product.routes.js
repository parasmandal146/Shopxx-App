import express from "express";
import { getAllProducts } from "../controllers/Product/getAllProducts.controller.js";
import { getProductById } from "../controllers/Product/getProductByid.controller.js";
import { createProduct }  from "../controllers/Product/createProduct.controller.js";
import { updateProduct }  from "../controllers/Product/updateProduct.controller.js";
import { deleteProduct }  from "../controllers/Product/deleteProduct.controller.js";
import verificationToken  from "../middlewares/verifyToken.middle.js";
import isAdmin            from "../middlewares/isAdmin.middileware.js";
import upload             from "../Config/multer.config.js";

const productRouter = express.Router();

// Public
productRouter.get("/",    getAllProducts);
productRouter.get("/:id", getProductById);

// Admin only
productRouter.post("/",    verificationToken, isAdmin, upload.single("image"), createProduct);
productRouter.put("/:id",  verificationToken, isAdmin, upload.single("image"), updateProduct);
productRouter.delete("/:id", verificationToken, isAdmin, deleteProduct);

export default productRouter;
