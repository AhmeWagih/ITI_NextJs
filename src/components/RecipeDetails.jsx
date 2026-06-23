import React from 'react';
import Link from 'next/link';

const RecipeDetails = (props) => {
    if (!props.id) return null;

    return (
        <div className="container-fluid px-0 mb-5 animate-fade-in-up">
            {/* Hero Image Section */}
            <div className="position-relative w-100" style={{ height: "450px" }}>
                <img 
                    src={props.image} 
                    alt={props.name} 
                    className="w-100 h-100" 
                    style={{ objectFit: 'cover' }} 
                />
                <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 40%, rgba(0,0,0,0.6) 100%)" }}></div>
                
                <div className="position-absolute top-0 start-0 p-4 w-100">
                    <div className="container">
                        <Link href="/recipes" className="btn btn-tonal rounded-circle p-0 d-inline-flex justify-content-center align-items-center shadow-sm" style={{ width: "48px", height: "48px" }}>
                            <i className="material-icons">arrow_back</i>
                        </Link>
                    </div>
                </div>

                <div className="position-absolute bottom-0 start-0 p-4 w-100 pb-5" style={{ transform: "translateY(-40px)" }}>
                    <div className="container">
                        <span className="md-chip md-chip-primary mb-3 shadow-sm border-0">
                            {props.cuisine} Cuisine
                        </span>
                        <h1 className="text-h3 text-white mb-2 fw-bold" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
                            {props.name}
                        </h1>
                        <div className="d-flex align-items-center text-white gap-2">
                            <i className="material-icons text-warning" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}>star</i>
                            <span className="fw-medium">{props.rating}</span>
                            <span className="opacity-75 text-body2">({props.reviewCount} reviews)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Overlapping Card */}
            <div className="container position-relative z-1" style={{ marginTop: "-80px" }}>
                <div className="md-paper p-4 p-md-5 bg-white">
                    {/* Quick Info Bar */}
                    <div className="row g-3 mb-5 pb-4 border-bottom">
                        <div className="col-6 col-md-3">
                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-light rounded-circle p-2 d-flex align-items-center justify-content-center text-primary" style={{ width: "48px", height: "48px" }}>
                                    <i className="material-icons">schedule</i>
                                </div>
                                <div>
                                    <div className="text-body2 text-muted">Prep</div>
                                    <div className="fw-medium text-dark">{props.prepTimeMinutes}m</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-light rounded-circle p-2 d-flex align-items-center justify-content-center text-primary" style={{ width: "48px", height: "48px" }}>
                                    <i className="material-icons">blender</i>
                                </div>
                                <div>
                                    <div className="text-body2 text-muted">Cook</div>
                                    <div className="fw-medium text-dark">{props.cookTimeMinutes}m</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-light rounded-circle p-2 d-flex align-items-center justify-content-center text-primary" style={{ width: "48px", height: "48px" }}>
                                    <i className="material-icons">restaurant</i>
                                </div>
                                <div>
                                    <div className="text-body2 text-muted">Yield</div>
                                    <div className="fw-medium text-dark">{props.servings} pax</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-light rounded-circle p-2 d-flex align-items-center justify-content-center text-primary" style={{ width: "48px", height: "48px" }}>
                                    <i className="material-icons">local_fire_department</i>
                                </div>
                                <div>
                                    <div className="text-body2 text-muted">Energy</div>
                                    <div className="fw-medium text-dark">{props.caloriesPerServing} kcal</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row g-5 mb-5">
                        <div className="col-lg-4">
                            <h4 className="text-h6 text-dark mb-4 fw-bold">Ingredients</h4>
                            <div className="md-card-tonal p-4">
                                <ul className="list-unstyled mb-0">
                                    {props.ingredients?.map((ing, i) => (
                                        <li key={i} className="text-body1 text-dark mb-3 pb-3 border-bottom d-flex align-items-start gap-3">
                                            <i className="material-icons text-primary fs-5 mt-1">check_circle</i>
                                            {ing}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        
                        <div className="col-lg-8">
                            <h4 className="text-h6 text-dark mb-4 fw-bold">Instructions</h4>
                            <div className="d-flex flex-column gap-4">
                                {props.instructions?.map((inst, i) => (
                                    <div key={i} className="d-flex gap-4">
                                        <div className="d-flex flex-column align-items-center">
                                            <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: "36px", height: "36px", minWidth: "36px" }}>
                                                {i + 1}
                                            </div>
                                            {i !== props.instructions.length - 1 && (
                                                <div className="bg-light h-100 mt-2" style={{ width: "2px" }}></div>
                                            )}
                                        </div>
                                        <div className="pt-1 pb-3">
                                            <p className="text-body1 text-dark mb-0">{inst}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    
                    <div className="pt-4 border-top d-flex flex-wrap gap-2">
                        {props.tags?.map((tag, i) => (
                            <span key={i} className="md-chip">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeDetails;