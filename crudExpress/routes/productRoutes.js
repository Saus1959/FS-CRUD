import { Router } from "express";
import Product from "../models/product-model.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.get("/", (req, res) => {
  Product.find()
    .then((products) => {
      res.status(200).json({
        success: true,
        message: "Data received succesfully!",
        products,
      });
    })
    .catch((err) => {
      console.log(err.message);
      res.status(500).json({
        message: "Server issues!",
      });
    });
});

router.get("/:id", (req, res) => {
  Product.findById(req.params.id)
    .then((product) => {
      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found!",
        });
      }

      res.status(200).json({
        success: true,
        message: "Data received successfully!",
        product,
      });
    })
    .catch((err) => {
      if (err.name === "CastError") {
        return res.status(400).json({
          success: false,
          message: "Invalid product id!",
        });
      }

      console.error(err.message);
      res.status(500).json({
        success: false,
        message: "Server issues!",
      });
    });
});

router.get("/slug/:slug", (req, res) => {
  Product.findOne({ slug: req.params.slug })
    .then((product) => {
      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found!",
        });
      }

      res.status(200).json({
        success: true,
        message: "Data received successfully!",
        product,
      });
    })
    .catch((err) => {
      console.error(err.message);
      res.status(500).json({
        success: false,
        message: "Server issues!",
      });
    });
});

router.post("/", upload.array("images", 10), (req, res) => {
  const body = {
    ...req.body,
    images: (req.files ?? []).map((f) => `/uploads/${f.filename}`),
    createdBy: req.user.id,
  };
  Product.create(body)
    .then((product) => {
      res.status(201).json({
        success: true,
        message: "Product created successfully!",
        product,
      });
    })
    .catch((err) => {
      if (err.code === 11000) {
        return res.status(409).json({ error: "Product slug already exists" });
      }
      if (err.name === "ValidationError") {
        return res.status(400).json({ error: err.message });
      }
      console.error(err);
      res.status(500).json({ error: "Server error" });
    });
});

router.patch("/slug/:slug", upload.array("images", 10), (req, res) => {
  const { slug, images, createdBy, ...updates } = req.body;

  if (updates.discountPrice === "") updates.discountPrice = null;

  if (req.files?.length) {
    updates.images = req.files.map((f) => `/uploads/${f.filename}`);
  }

  Product.findOneAndUpdate(
    { slug: req.params.slug, createdBy: req.user.id },
    updates,
    {
      returnDocument: "after",
      runValidators: true,
    },
  )
    .then((product) => {
      if (!product) {
        return res
          .status(404)
          .json({ error: "Product not found or you are not its owner!" });
      }

      res.status(200).json({
        success: true,
        message: "Product updated successfully!",
        product,
      });
    })
    .catch((err) => {
      if (err.name === "ValidationError") {
        return res.status(400).json({ error: err.message });
      }
      if (err.name === "CastError") {
        return res.status(400).json({ error: "Invalid data format" });
      }
      console.error(err.message);
      res.status(500).json({ error: "Server error" });
    });
});

router.delete("/slug/:slug", (req, res) => {
  Product.deleteOne({ slug: req.params.slug, createdBy: req.user.id })
    .then((product) => {
      if (product.deletedCount === 0) {
        return res
          .status(404)
          .json({ message: "Product not found or you are not its owner" });
      }

      res.status(200).json({
        success: true,
        message: "Product deleted sucessfuly!",
        product,
      });
    })
    .catch((err) => {
      if (err.name === "CastError" || err.name === "BSONError") {
        return res.status(400).json({ message: "Invalid ID format" });
      }

      // 4. Handle unexpected database or server errors
      console.error("Delete error:", err);
      res.status(500).json({ message: "Internal server error" });
    });
});

export default router;
