import React from "react";
import { getSession } from "next-auth/react";
import ProductForm from "@/components/ProductForm";

const AddProductPage = () => {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">➕ Add New Product</h2>
      <ProductForm />
    </div>
  );
};

export default AddProductPage;

export async function getServerSideProps(context) {
  const session = await getSession(context);

  // Protect this page — redirect to signin if no session
  if (!session) {
    return {
      redirect: {
        destination: "/api/auth/signin",
        permanent: false,
      },
    };
  }

  return {
    props: { session },
  };
}
