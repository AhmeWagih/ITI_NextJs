import React from "react";
import Recipes from "@/components/Recipes";

const RecipesPage = ({ recipes }) => {
  return (
    <div className="container mt-5 mb-5 animate-fade-in-up">
      <div className="text-center mb-5">
        <h1 className="text-h3 mb-3 text-dark">
          Culinary Delights
        </h1>
        <p className="text-h6 text-muted">Discover recipes from around the globe (ISR enabled).</p>
      </div>
      <Recipes recipes={recipes} />
    </div>
  );
};

export default RecipesPage;

export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/recipes");
  const data = await res.json();
  return {
    props: {
      recipes: data.recipes,
    }, // SSG
    revalidate: 5, // ISR
  };
}