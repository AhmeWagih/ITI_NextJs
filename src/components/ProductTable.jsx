import React from "react";
import Link from "next/link";

const ProductTable = ({ products, session, onDelete }) => {
  return (
    <div className="md-paper mt-4 animate-fade-in-up">
      <div className="table-responsive">
        <table className="md-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Product Details</th>
              <th>Category</th>
              <th className="text-end">Price</th>
              {session && <th className="text-end">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {products.map((p, index) => (
              <tr key={p._id}>
                <td className="text-muted">{index + 1}</td>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-light d-flex align-items-center justify-content-center border" style={{ width: "40px", height: "40px", borderRadius: "4px" }}>
                      {p.thumbnail ? (
                        <img
                          src={p.thumbnail}
                          alt={p.title}
                          className="w-100 h-100"
                          style={{ objectFit: "cover", borderRadius: "3px" }}
                        />
                      ) : (
                        <i className="material-icons text-muted" style={{ fontSize: "20px" }}>image</i>
                      )}
                    </div>
                    <div>
                      <Link
                        href={`/products/${p._id}`}
                        className="text-decoration-none text-body1 fw-medium text-dark d-block"
                      >
                        {p.title}
                      </Link>
                      <div className="text-body2 text-muted text-truncate" style={{ maxWidth: "250px" }}>
                        {p.description || "No description"}
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="md-chip">
                    {p.category || "General"}
                  </span>
                </td>
                <td className="text-end fw-medium" style={{ color: "var(--md-primary)" }}>
                  ${p.price?.toFixed(2)}
                </td>
                {session && (
                  <td className="text-end">
                    <Link
                      href={`/products/edit/${p._id}`}
                      className="btn btn-text text-primary p-2 me-2"
                      style={{ minWidth: "0" }}
                      title="Edit"
                    >
                      <i className="material-icons">edit</i>
                    </Link>
                    <button
                      className="btn btn-text text-danger p-2"
                      style={{ minWidth: "0" }}
                      onClick={() => onDelete(p._id)}
                      title="Delete"
                    >
                      <i className="material-icons">delete</i>
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
