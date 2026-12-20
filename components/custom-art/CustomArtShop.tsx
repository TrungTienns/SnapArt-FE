"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { snapArtApi } from "@/lib/snapart-api";

type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  imageUrls: string[];
  status: "available" | "sold";
};

const currency = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 });

export function CustomArtShop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;
    snapArtApi<{ products: Product[] }>("/products?status=available")
      .then(({ products: next }) => { if (active) { setProducts(next); setState("ready"); } })
      .catch(() => { if (active) setState("error"); });
    return () => { active = false; };
  }, []);

  return (
    <section className="custom-art-shop" aria-labelledby="available-art-title">
      <div className="custom-art-shop-heading">
        <div>
          <p className="custom-art-kicker">One of one / Available now</p>
          <h2 id="available-art-title">Originals from the studio.</h2>
        </div>
        <p>Each piece is painted once. When it finds a home, it leaves this shelf.</p>
      </div>

      {state === "loading" && <p role="status" className="py-10 text-lg">Gathering the latest pieces…</p>}
      {state === "error" && <p role="alert" className="border border-[var(--color-text-primary)]/30 p-5">The shelf is taking a moment. Please email the studio and we’ll share what is available.</p>}
      {state === "ready" && products.length === 0 && <p className="border border-[var(--color-text-primary)]/20 p-8 text-lg">No original is waiting on the shelf today. <a className="underline underline-offset-4" href="mailto:snaparthcm@gmail.com?subject=Original%20art%20request">Ask about the next one ↗</a></p>}
      {products.length > 0 && (
        <ul className="custom-art-grid">
          {products.map((product) => (
            <li key={product.id} className="custom-art-card">
              <Link className="custom-art-card-image" href={`/custom-art/${product.id}`} aria-label={`View detail: ${product.title}`}>
                <Image src={product.imageUrl} alt={product.title} fill sizes="(max-width: 760px) 100vw, 60vw" unoptimized />
                <span className="custom-art-card-detail">View detail ↗</span>
              </Link>
              <div className="custom-art-card-content">
                <div className="custom-art-card-title">
                  <h3>{product.title}</h3>
                  <p className="custom-art-card-price">{currency.format(product.price)}</p>
                </div>
                {product.description && <p className="custom-art-card-description">{product.description}</p>}
                <a className="custom-art-card-link" href={`mailto:snaparthcm@gmail.com?subject=Purchase%20${encodeURIComponent(product.title)}`}>Enquire about this original ↗</a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
