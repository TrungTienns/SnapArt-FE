"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { snapArtApi } from "@/lib/snapart-api";

type Product = { id: string; title: string; description: string; price: number; imageUrl: string; imageUrls?: string[]; status: "available" | "sold" };
const currency = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 });

export function ProductDetail({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [selected, setSelected] = useState(0);
  const [error, setError] = useState(false);
  useEffect(() => { snapArtApi<{ product: Product }>(`/products/${id}`).then(({ product: value }) => setProduct(value)).catch(() => setError(true)); }, [id]);
  if (error) return <p className="custom-art-detail-message" role="alert">This original could not be found. <Link href="/custom-art">Return to the shelf ↗</Link></p>;
  if (!product) return <p className="custom-art-detail-message" role="status">Opening the studio shelf…</p>;
  const images = product.imageUrls?.length ? product.imageUrls : [product.imageUrl];
  return (
    <article className="custom-art-detail">
      <Link className="custom-art-back" href="/custom-art">← Back to originals</Link>
      <div className="custom-art-detail-layout">
        <div className="custom-art-detail-gallery">
          <div className="custom-art-detail-main-image"><Image src={images[selected]} alt={product.title} fill sizes="(max-width: 800px) 100vw, 58vw" priority unoptimized /></div>
          {images.length > 1 && <div className="custom-art-thumbnails" role="list" aria-label="Product images">{images.map((image, index) => <button key={image} type="button" className={index === selected ? "is-selected" : ""} onClick={() => setSelected(index)} aria-label={`View image ${index + 1}`}><Image src={image} alt="" fill sizes="96px" unoptimized /></button>)}</div>}
        </div>
        <div className="custom-art-detail-copy"><p className="custom-art-kicker">Original / One of one</p><h1>{product.title}</h1><p className="custom-art-detail-price">{currency.format(product.price)}</p>{product.description && <p className="custom-art-detail-description">{product.description}</p>}<p className="custom-art-detail-note">Painted by hand in the SnapArt studio. There is only one of this piece.</p>{product.status === "available" ? <a className="custom-art-enquire" href={`mailto:snaparthcm@gmail.com?subject=Purchase%20${encodeURIComponent(product.title)}`}>Enquire about this original ↗</a> : <p className="custom-art-sold">This original has found a home.</p>}</div>
      </div>
    </article>
  );
}
