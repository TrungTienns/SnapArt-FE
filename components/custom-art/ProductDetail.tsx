"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { snapArtApi } from "@/lib/snapart-api";
import { useMessages } from "@/locales";

export type Product = { id: string; title: string; description: string; price: number; imageUrl: string; imageUrls?: string[]; status: "available" | "sold" };
const currency = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 });

export function ProductDetail({ id, initialProduct }: { id: string; initialProduct?: Product | null }) {
  const { customArtPage: t } = useMessages();
  const [product, setProduct] = useState<Product | null>(initialProduct ?? null);
  const [selected, setSelected] = useState(0);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (initialProduct) return;
    snapArtApi<{ product: Product }>(`/products/${id}`)
      .then(({ product: value }) => setProduct(value))
      .catch(() => setError(true));
  }, [id, initialProduct]);
  if (error) return <p className="custom-art-detail-message" role="alert">{t.detailNotFound} <Link href="/custom-art">{t.detailReturn}</Link></p>;
  if (!product) return <p className="custom-art-detail-message" role="status">{t.detailLoading}</p>;
  const images = product.imageUrls?.length ? product.imageUrls : [product.imageUrl];
  return (
    <article className="custom-art-detail">
      <Link className="custom-art-back" href="/custom-art">{t.detailBack}</Link>
      <div className="custom-art-detail-layout">
        <div className="custom-art-detail-gallery">
          <div className="custom-art-detail-main-image"><Image src={images[selected]} alt={product.title} fill sizes="(max-width: 800px) 100vw, 58vw" priority /></div>
          {images.length > 1 && <div className="custom-art-thumbnails" role="list" aria-label={t.detailImagesLabel}>{images.map((image, index) => <button key={image} type="button" className={index === selected ? "is-selected" : ""} onClick={() => setSelected(index)} aria-label={`${t.detailViewImage} ${index + 1}`}><Image src={image} alt="" fill sizes="96px" /></button>)}</div>}
        </div>
        <div className="custom-art-detail-copy"><p className="custom-art-kicker">{t.detailKicker}</p><h1>{product.title}</h1><p className="custom-art-detail-price">{currency.format(product.price)}</p>{product.description && <p className="custom-art-detail-description">{product.description}</p>}<p className="custom-art-detail-note">{t.detailNote}</p>{product.status === "available" ? <a className="custom-art-enquire" href={`mailto:snaparthcm@gmail.com?subject=Purchase%20${encodeURIComponent(product.title)}`}>{t.enquireCta}</a> : <p className="custom-art-sold">{t.detailSold}</p>}</div>
      </div>
    </article>
  );
}
