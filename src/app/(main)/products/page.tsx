import dbConnect from "@/lib/dbConnect";
import Product from "@/lib/models/Product";
import ProductCard from "@/components/ProductCard";
import { IProduct } from "@/types";

export const metadata = {
  title: "Products | ShopWave",
  description:
    "Browse our premium collection of tech products including smartphones, laptops, and accessories.",
};

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  await dbConnect();

  const products = (await Product.find({}).lean()) as unknown as IProduct[];

  if (products.length === 0) {
    const res = await fetch("https://dummyjson.com/products?limit=100");
    if (res.ok) {
      const seeded = await res.json();
      
      const productsToInsert = seeded.products.map((p: any) => ({
        title: p.title,
        description: p.description,
        price: p.price,
        thumbnail: p.thumbnail,
        category: p.category,
        rating: p.rating,
        brand: p.brand || "Unknown",
      }));
      
      await Product.insertMany(productsToInsert);
      
      const newProducts = (await Product.find({}).lean()) as unknown as IProduct[];
      
      return (  
        <ProductsGrid
          products={newProducts.map((p) => ({
            ...p,
            _id: String(p._id),
          }))}
        />
      );
    }
  }

  return (
    <ProductsGrid
      products={products.map((p) => ({ ...p, _id: String(p._id) }))}
    />
  );
}

function ProductsGrid({
  products,
}: {
  products: IProduct[];
}) {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 to-indigo-600/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Our Products
            </span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Explore our handpicked selection of premium tech products. Each item
            is chosen for quality, innovation, and value.
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 px-3 py-1 text-xs font-medium text-violet-300">
              {products.length} items
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No products found.</p>
            <p className="text-muted-foreground text-sm mt-2">
              Make sure MongoDB is running and check your connection.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                _id={product._id}
                title={product.title}
                description={product.description}
                price={product.price}
                thumbnail={product.thumbnail}
                category={product.category}
                rating={product.rating}
                brand={product.brand}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
