import React from "react";
import { getSession } from "next-auth/react";
import ProductForm from "@/components/ProductForm";
import connectDB from "@/lib/mongodb";
import Product from "@/models/product";

const EditProductPage = ({ product }) => {
  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <h1 className="text-danger">Product not found</h1>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">✏️ Edit Product</h2>
      <ProductForm product={product} />
    </div>
  );
};

export default EditProductPage;

export async function getServerSideProps(context) {
  const session = await getSession(context);

  // Protect this page
  if (!session) {
    return {
      redirect: {
        destination: "/api/auth/signin",
        permanent: false,
      },
    };
  }

  const { id } = context.params;

  try {
    await connectDB();
    const product = await Product.findById(id).lean();

    if (!product) {
      return { props: { product: null, session } };
    }

    const serialized = {
      ...product,
      _id: product._id.toString(),
      createdAt: product.createdAt?.toISOString() || null,
      updatedAt: product.updatedAt?.toISOString() || null,
    };

    return {
      props: {
        product: serialized,
        session,
      },
    };
  } catch (err) {
    return { props: { product: null, session } };
  }
}
