import { signIn, useSession } from "next-auth/react";
import React from "react";
import Link from "next/link";

const HomeComponent = () => {
  const { data: session } = useSession();

  return (
    <div className="container mt-5 py-5 text-center animate-fade-in-up">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="text-h3 mb-3 text-primary" style={{ color: "var(--md-primary)" }}>
            Material Design NextCRUD
          </h1>
          <p className="text-h6 text-muted mb-5 px-md-5">
            A robust web application built with Next.js Pages Router, Mongoose, NextAuth, and the classic Material Design aesthetic.
          </p>

          {!session ? (
            <div className="md-paper p-5 mx-auto" style={{ maxWidth: "500px" }}>
              <div className="mb-4">
                <i className="material-icons mb-3" style={{ fontSize: "48px", color: "var(--md-primary)" }}>lock</i>
                <h3 className="text-h5 mb-2">Authentication Required</h3>
                <p className="text-body2 text-muted">Sign in to gain full access to the database and manage products.</p>
              </div>
              <button
                className="btn btn-primary w-100"
                style={{ height: "48px" }}
                onClick={() => signIn()}
              >
                Sign In with Providers
              </button>
            </div>
          ) : (
            <div className="md-paper p-5 mx-auto" style={{ maxWidth: "600px", borderTop: "4px solid var(--md-secondary)" }}>
              <div className="mb-4">
                <i className="material-icons mb-3" style={{ fontSize: "48px", color: "var(--md-secondary)" }}>check_circle</i>
                <h3 className="text-h5 mb-2">Welcome back, {session.user?.name}!</h3>
                <p className="text-body1 text-muted">You have administrative privileges to create, read, update, and delete products.</p>
              </div>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center mt-4">
                <Link href="/products" className="btn btn-primary" style={{ height: "48px" }}>
                  Manage Products
                </Link>
                <Link href="/products/add" className="btn btn-outline-primary" style={{ height: "48px" }}>
                  Add Product
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeComponent;