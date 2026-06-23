import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";

import { IProduct } from "@/types";

export default function ProductCardDetails({
  title,
  description,
  price,
  thumbnail,
  category,
  rating,
  brand,
}: IProduct) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-8">
      <Card className="w-full max-w-5xl overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm shadow-2xl shadow-violet-500/5">
        <div className="grid md:grid-cols-2 gap-0">
          <div className="relative aspect-square md:aspect-auto bg-gradient-to-br from-violet-950/50 to-indigo-950/50 overflow-hidden">
            <Image
              src={thumbnail}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute top-4 left-4">
              <Badge className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-0 px-3 py-1.5 text-xs uppercase tracking-wider font-semibold shadow-lg shadow-violet-500/30">
                {category}
              </Badge>
            </div>
          </div>

          <CardContent className="p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
                {brand}
              </span>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                {title}
              </h1>

              <div className="flex items-center gap-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`h-5 w-5 ${
                        i < fullStars
                          ? "text-amber-400"
                          : i === fullStars && hasHalf
                            ? "text-amber-400/50"
                            : "text-muted-foreground/30"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground font-medium">
                  {rating} / 5.0
                </span>
              </div>

              <Separator className="bg-white/10" />

              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                {description}
              </p>

              <Separator className="bg-white/10" />

              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                  ${price}
                </span>
                <span className="text-sm text-muted-foreground">USD</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/products"
                className={buttonVariants({ className: "flex-1 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5" })}
              >
                  <svg
                    className="mr-2 h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                    />
                  </svg>
                  Back to Products
              </Link>
            </div>
          </CardContent>
        </div>
      </Card>
    </div>
  );
}
