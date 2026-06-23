import React from "react";
import Link from "next/link";
import { getSession } from "next-auth/react";
import connectDB from "@/lib/mongodb";
import Product from "@/models/product";

const ProductDetail = ({ product, session }) => {
  if (!product) {
    return (
      <div className="container mt-5 text-center animate-fade-in-up">
        <div className="md-paper p-5 d-inline-block">
          <i className="material-icons mb-3 text-danger" style={{ fontSize: "48px" }}>error_outline</i>
          <h2 className="text-h5 text-dark mb-4">Product not found</h2>
          <Link href="/products" className="btn btn-outline-primary">
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products/${product._id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        window.location.href = "/products";
      }
    } catch (err) {
      alert("Error deleting product");
    }
  }

  return (
    <div className="container mt-5 mb-5 animate-fade-in-up">
      <Link href="/products" className="btn btn-text mb-4">
        <i className="material-icons me-2">arrow_back</i>
        Back to Catalog
      </Link>

      <div className="md-paper overflow-hidden">
        <div className="row g-0">
          {product.thumbnail && (
            <div className="col-md-5 col-lg-4 bg-light d-flex align-items-center justify-content-center p-4 border-end">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="img-fluid"
                style={{
                  maxHeight: "400px",
                  objectFit: "contain",
                }}
              />
            </div>
          )}
          <div className={product.thumbnail ? "col-md-7 col-lg-8" : "col-12"}>
            <div className="p-4 p-md-5 h-100 d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start mb-4 gap-3 flex-wrap">
                <div>
                  <span className="md-chip md-chip-primary mb-2">
                    {product.category || "General"}
                  </span>
                  <h1 className="text-h4 text-dark mb-0">{product.title}</h1>
                </div>
                <div>
                  <h2 className="text-h4 mb-0" style={{ color: "var(--md-primary)" }}>
                    ${product.price?.toFixed(2)}
                  </h2>
                </div>
              </div>
              
              <div className="mb-4 flex-grow-1">
                <h6 className="text-subtitle1 text-muted fw-medium mb-2">Description</h6>
                <p className="text-body1 text-dark" style={{ lineHeight: "1.6" }}>
                  {product.description || "No description provided for this product."}
                </p>
              </div>

              <div className="d-flex justify-content-between align-items-center pt-4 border-top mt-auto">
                <div className="text-body2 text-muted">
                  <i className="material-icons align-text-bottom me-1" style={{ fontSize: "16px" }}>calendar_today</i>
                  Added on {new Date(product.createdAt).toLocaleDateString()}
                </div>

                {session && (
                  <div className="d-flex gap-2">
                    <Link
                      href={`/products/edit/${product._id}`}
                      className="btn btn-outline-primary"
                    >
                      <i className="material-icons me-2" style={{ fontSize: "18px" }}>edit</i>
                      Edit
                    </Link>
                    <button
                      className="btn btn-outline-danger"
                      onClick={handleDelete}
                    >
                      <i className="material-icons me-2" style={{ fontSize: "18px" }}>delete</i>
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);
  const { productId } = context.params;

  try {
    await connectDB();
    const product = await Product.findById(productId).lean();

    if (!product) {
      return { props: { product: null, session: session ? JSON.parse(JSON.stringify(session)) : null } };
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
        session: session ? JSON.parse(JSON.stringify(session)) : null,
      },
    };
  } catch (err) {
    return { props: { product: null, session: session ? JSON.parse(JSON.stringify(session)) : null } };
  }
}
