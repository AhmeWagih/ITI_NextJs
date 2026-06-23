// GET all products & POST new product
import connectDB from "@/lib/mongodb";
import Product from "@/models/product";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(req, res) {
  await connectDB();

  // GET — anyone can access
  if (req.method === "GET") {
    try {
      const products = await Product.find().sort({ createdAt: -1 });
      return res.status(200).json(products);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  // POST — session required
  if (req.method === "POST") {
    const session = await getServerSession(req, res, authOptions);
    if (!session) {
      return res.status(401).json({ error: "You must be signed in to create a product" });
    }
    try {
      const { title, description, price, category, thumbnail } = req.body;
      const product = await Product.create({
        title,
        description,
        price,
        category,
        thumbnail,
      });
      return res.status(201).json(product);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
