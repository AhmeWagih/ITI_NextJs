import Image from "next/image";
import Link from "next/link";
import React from "react";

const Recipes = ({ recipes }) => {
  if (!recipes || recipes.length === 0) return null;

  return (
    <div className="row g-4">
      {recipes.map((r) => (
        <div key={r.id} className="col-sm-6 col-lg-4 col-xl-3">
          <div className="md-card h-100 position-relative">
            <div className="position-relative overflow-hidden bg-light" style={{ height: "220px" }}>
              <img
                src={r.image}
                alt={r.name}
                className="w-100 h-100 transition-all"
                style={{ objectFit: "cover" }}
                onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
              />
              <div className="position-absolute top-0 end-0 m-3">
                <span className="md-chip bg-white shadow-sm fw-bold px-3 py-1 text-dark" style={{ height: "auto" }}>
                  <i className="material-icons text-warning me-1" style={{ fontSize: "16px" }}>star</i>
                  {r.rating}
                </span>
              </div>
            </div>
            
            <div className="card-body p-4 d-flex flex-column flex-grow-1">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="md-chip md-chip-primary px-3 py-1" style={{ height: "auto", fontSize: "12px", borderRadius: "100px" }}>
                  {r.cuisine}
                </span>
                <span className="text-body2 text-muted d-flex align-items-center fw-medium">
                  <i className="material-icons me-1" style={{ fontSize: "16px" }}>schedule</i>
                  {r.prepTimeMinutes + r.cookTimeMinutes}m
                </span>
              </div>
              
              <h5 className="text-h6 text-dark fw-bold mb-3" style={{ lineHeight: "1.3" }}>
                {r.name}
              </h5>
              
              <div className="mt-auto pt-3">
                <Link href={`/recipes/${r.id}`} className="btn btn-tonal w-100">
                  View Recipe
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Recipes;
