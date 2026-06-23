import React, { useReducer } from "react";
import { useRouter } from "next/router";

const initialState = {
  data: null,
  error: null,
  pending: false,
  success: false,
};

function formReducer(state, action) {
  switch (action.type) {
    case "SUBMIT":
      return { ...state, pending: true, error: null, success: false };
    case "SUCCESS":
      return { data: action.payload, error: null, pending: false, success: true };
    case "ERROR":
      return { ...state, error: action.payload, pending: false, success: false };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

const ProductForm = ({ product }) => {
  const router = useRouter();
  const isEdit = !!product;

  const [state, dispatch] = useReducer(formReducer, initialState);

  async function handleSubmit(e) {
    e.preventDefault();
    dispatch({ type: "SUBMIT" });

    const formData = new FormData(e.target);
    const body = {
      title: formData.get("title"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      category: formData.get("category"),
      thumbnail: formData.get("thumbnail"),
    };

    try {
      const url = isEdit
        ? `/api/products/${product._id}`
        : "/api/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      dispatch({ type: "SUCCESS", payload: data });
      setTimeout(() => {
        router.push("/products");
      }, 1000);
    } catch (err) {
      dispatch({ type: "ERROR", payload: err.message });
    }
  }

  return (
    <div className="container mt-5 mb-5 animate-fade-in-up">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="md-paper p-4 p-md-5">
            <h2 className="text-h5 mb-4 pb-3 border-bottom" style={{ color: "var(--md-primary)" }}>
              {isEdit ? "Edit Product" : "New Product"}
            </h2>
            
            {state.success && (
              <div className="alert alert-success d-flex align-items-center mb-4 border-0" style={{ backgroundColor: "#E8F5E9", color: "#2E7D32" }}>
                <i className="material-icons me-2">check_circle</i>
                Product {isEdit ? "updated" : "created"} successfully. Redirecting...
              </div>
            )}
            {state.error && (
              <div className="alert alert-danger d-flex align-items-center mb-4 border-0" style={{ backgroundColor: "#FFEBEE", color: "#C62828" }}>
                <i className="material-icons me-2">error</i>
                {state.error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="form-floating mb-4">
                <input
                  type="text"
                  className="form-control"
                  id="title"
                  name="title"
                  defaultValue={product?.title || ""}
                  required
                  placeholder="Title"
                />
                <label htmlFor="title">Product Title *</label>
              </div>

              <div className="form-floating mb-4">
                <input
                  type="number"
                  className="form-control"
                  id="price"
                  name="price"
                  step="0.01"
                  min="0"
                  defaultValue={product?.price || ""}
                  required
                  placeholder="Price"
                />
                <label htmlFor="price">Price ($) *</label>
              </div>

              <div className="form-floating mb-4">
                <textarea
                  className="form-control"
                  id="description"
                  name="description"
                  defaultValue={product?.description || ""}
                  placeholder="Description"
                  style={{ height: "100px" }}
                ></textarea>
                <label htmlFor="description">Description</label>
              </div>

              <div className="form-floating mb-4">
                <input
                  type="text"
                  className="form-control"
                  id="category"
                  name="category"
                  defaultValue={product?.category || ""}
                  placeholder="Category"
                />
                <label htmlFor="category">Category</label>
              </div>

              <div className="form-floating mb-5">
                <input
                  type="url"
                  className="form-control"
                  id="thumbnail"
                  name="thumbnail"
                  defaultValue={product?.thumbnail || ""}
                  placeholder="Thumbnail URL"
                />
                <label htmlFor="thumbnail">Thumbnail URL</label>
              </div>

              <div className="d-flex justify-content-end gap-3 pt-3 border-top">
                <button
                  type="button"
                  className="btn btn-text text-secondary"
                  onClick={() => router.back()}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={state.pending}
                >
                  {state.pending ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
