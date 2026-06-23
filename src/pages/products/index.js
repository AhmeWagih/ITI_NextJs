import React, { useState } from "react";
import Link from "next/link";
import { getSession } from "next-auth/react";
import ProductTable from "@/components/ProductTable";
import connectDB from "@/lib/mongodb";
import Product from "@/models/product";

const ProductsPage = ({ products: initialProducts, session }) => {
  const [products, setProducts] = useState(initialProducts);

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts(products.filter((p) => p._id !== id));
      } else {
        const data = await res.json();
        alert(data.error || "Failed to delete");
      }
    } catch (err) {
      alert("Error deleting product");
    }
  }

  return (
    <div className="container mt-5 mb-5 animate-fade-in-up">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h1 className="text-h4 mb-1" style={{ color: "var(--md-primary)" }}>Products Catalog</h1>
          <p className="text-body2 text-muted mb-0">
            {products.length} {products.length === 1 ? "item" : "items"} available
          </p>
        </div>
        {session && (
          <Link href="/products/add" className="btn btn-primary">
            <i className="material-icons me-2" style={{ fontSize: "18px" }}>add</i>
            Add Product
          </Link>
        )}
      </div>

      {!session && (
        <div className="md-paper p-3 mb-4 d-flex align-items-center gap-3 border-start border-warning border-4" style={{ backgroundColor: "#FFF8E1" }}>
          <i className="material-icons text-warning">warning</i>
          <div>
            <h6 className="mb-0 text-dark fw-medium">Read-Only Mode</h6>
            <span className="text-body2 text-muted">Sign in to unlock full CRUD operations and view all products.</span>
          </div>
        </div>
      )}

      {products.length === 0 ? (
        <div className="md-paper text-center py-5 mt-4">
          <i className="material-icons mb-3 text-muted" style={{ fontSize: "48px" }}>inventory_2</i>
          <h3 className="text-h6 text-muted">No products found</h3>
          <p className="text-body2 text-muted mb-4">Get started by creating your first product.</p>
          {session && (
            <Link href="/products/add" className="btn btn-primary">
              Create Product
            </Link>
          )}
        </div>
      ) : (
        <ProductTable
          products={products}
          session={session}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default ProductsPage;

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);

  await connectDB();
  const allProducts = await Product.find().sort({ createdAt: -1 }).lean();
  
  const serialized = allProducts.map((p) => ({
    ...p,
    _id: p._id.toString(),
    createdAt: p.createdAt?.toISOString() || null,
    updatedAt: p.updatedAt?.toISOString() || null,
  }));

  const products = session ? serialized : serialized.slice(0, 1);

  return {
    props: {
      products,
      session: JSON.parse(JSON.stringify(session)), // Ensure plain object
    },
  };
}