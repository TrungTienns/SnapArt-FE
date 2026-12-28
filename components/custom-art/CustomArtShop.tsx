"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { snapArtApi } from "@/lib/snapart-api";
import { useMessages } from "@/locales";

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
  const { customArtPage: t } = useMessages();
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
          <p className="custom-art-kicker">{t.shopKicker}</p>
          <h2 id="available-art-title">{t.shopTitle}</h2>
        </div>
        <p>{t.shopNote}</p>
      </div>

      {state === "loading" && <p role="status" className="py-10 text-lg">{t.loading}</p>}
      {state === "error" && <p role="alert" className="border border-[var(--color-text-primary)]/30 p-5">{t.error}</p>}
      {state === "ready" && products.length === 0 && <p className="border border-[var(--color-text-primary)]/20 p-8 text-lg">{t.empty} <a className="underline underline-offset-4" href="mailto:snaparthcm@gmail.com?subject=Original%20art%20request">{t.emptyAction}</a></p>}
      {products.length > 0 && (
        <ul className="custom-art-grid">
          {products.map((product) => (
            <li key={product.id} className="custom-art-card">
              <Link className="custom-art-card-image" href={`/custom-art/${product.id}`} aria-label={`${t.viewDetailLabel}: ${product.title}`}>
                <Image src={product.imageUrl} alt={product.title} fill sizes="(max-width: 760px) 100vw, 60vw" unoptimized />
                <span className="custom-art-card-detail">{t.viewDetailCta}</span>
              </Link>
              <div className="custom-art-card-content">
                <div className="custom-art-card-title">
                  <h3>{product.title}</h3>
                  <p className="custom-art-card-price">{currency.format(product.price)}</p>
                </div>
                {product.description && <p className="custom-art-card-description">{product.description}</p>}
                <a className="custom-art-card-link" href={`mailto:snaparthcm@gmail.com?subject=Purchase%20${encodeURIComponent(product.title)}`}>{t.enquireCta}</a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
