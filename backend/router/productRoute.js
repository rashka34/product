const productController = require("../controllers/prodectController")
const uploadImage = require("../middleware/uploadImage")
const express = require("express")

const router = express.Router()

router.post("/create/product", uploadImage.single("img"), productController.createProduct);

router.get("/read/products", productController.getProducts);

router.get("/read/product/:id", productController.getProductById);

router.put("/update/product/:id", uploadImage.single("img"), productController.updateProduct);

router.delete("/delete/product/:id", productController.deleteProduct);


module.exports = router