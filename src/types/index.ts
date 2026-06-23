import { Document } from "mongoose";

export interface IProductBase {
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  rating: number;
  brand: string;
}

export interface IProductDocument extends IProductBase, Document {}

export interface IProduct extends IProductBase {
  _id: string;
}
