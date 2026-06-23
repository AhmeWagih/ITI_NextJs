import { notFound } from "next/navigation";
import dbConnect from "@/lib/dbConnect";
import Product from "@/lib/models/Product";
import ProductCardDetails from "@/components/ProductCardDetails";
import mongoose from "mongoose";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    notFound();
  }

  await dbConnect();
  const product = await Product.findById(id).lean();

  if (!product) {
    notFound();
  }

  return (
    <ProductCardDetails
      _id={String(product._id)}
      title={product.title}
      description={product.description}
      price={product.price}
      thumbnail={product.thumbnail}
      category={product.category}
      rating={product.rating}
      brand={product.brand}
    />
  );
}
