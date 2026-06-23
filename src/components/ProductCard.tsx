import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { IProduct } from "@/types";

export default function ProductCard({
  _id,
  title,
  price,
  thumbnail,
  category,
  rating,
  brand,
}: IProduct) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <Link href={`/products/${_id}`} className="group block">
      <Card className="relative overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/10 hover:-translate-y-2 hover:border-violet-500/30">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 to-indigo-600/0 transition-all duration-500 group-hover:from-violet-600/5 group-hover:to-indigo-600/5 pointer-events-none" />

        <CardHeader className="p-0">
          <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-muted/50 to-muted">
            <Image
              src={thumbnail}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-3 right-3">
              <div className="rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-lg shadow-violet-500/30">
                ${price}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Badge
              variant="secondary"
              className="text-[10px] uppercase tracking-wider font-semibold bg-violet-500/10 text-violet-400 border-violet-500/20 hover:bg-violet-500/20"
            >
              {category}
            </Badge>
            <span className="text-xs text-muted-foreground font-medium">
              {brand}
            </span>
          </div>

          <h3 className="font-semibold text-sm leading-tight line-clamp-2 transition-colors duration-300 group-hover:text-violet-400">
            {title}
          </h3>

          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className={`h-3.5 w-3.5 ${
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
            <span className="text-xs text-muted-foreground">{rating}</span>
          </div>
        </CardContent>

        <CardFooter className="px-4 pb-4 pt-0">
          <div className="w-full flex items-center justify-between">
            <span className="text-lg font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              ${price}
            </span>
            <span className="text-xs text-muted-foreground opacity-0 transition-all duration-300 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0">
              View Details →
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
