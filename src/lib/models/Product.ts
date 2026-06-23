import mongoose, { Schema, Model } from "mongoose";
import { IProductDocument } from "@/types";

const ProductSchema: Schema = new Schema<IProductDocument>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    thumbnail: { type: String, required: true },
    category: { type: String, required: true },
    rating: { type: Number, required: true, min: 0, max: 5 },
    brand: { type: String, required: false, default: "Unknown" },
  },
  { timestamps: true }
);

const Product: Model<IProductDocument> =
  mongoose.models.Product || mongoose.model<IProductDocument>("Product", ProductSchema);

export default Product;
