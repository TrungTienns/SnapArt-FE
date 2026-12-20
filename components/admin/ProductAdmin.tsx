"use client";

import { useState } from "react";
import { snapArtApi, SnapArtApiError } from "@/lib/snapart-api";

type Product = { id: string; title: string; description: string; price: number; imageUrl: string; status: "available" | "sold"; };
const inputClass = "min-w-0 min-h-11 rounded-sm border border-current bg-white px-3 py-2 text-base";
const actionClass = "inline-flex min-h-11 items-center rounded-full border border-current px-4 py-1 text-sm font-semibold hover:bg-[var(--color-surface-raised)] disabled:opacity-50";

export function ProductAdmin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadProducts() {
    setBusy(true); setMessage("");
    try {
      const result = await snapArtApi<{ products: Product[] }>("/admin/products");
      setProducts(result.products);
    } catch (cause) {
      setMessage(cause instanceof SnapArtApiError && cause.status === 401 ? "Sign in above first, then refresh the product shelf." : "Could not load products.");
    } finally { setBusy(false); }
  }

  async function addProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true); setMessage("");
    try {
      const imageUrl = String(data.get("imageUrl") ?? "").trim();
      const imageUrls = String(data.get("imageUrls") ?? "").split(/[,\n]/).map((value) => value.trim()).filter(Boolean);
      const result = await snapArtApi<{ product: Product }>("/admin/products", { method: "POST", body: JSON.stringify({ title: data.get("title"), description: data.get("description"), price: data.get("price"), imageUrl, imageUrls: imageUrls.length ? imageUrls : [imageUrl], status: "available" }) });
      setProducts((current) => [result.product, ...current]);
      form.reset(); setMessage("Original added to the shelf.");
    } catch (cause) {
      setMessage(cause instanceof SnapArtApiError ? cause.message : "Could not add this original.");
    } finally { setBusy(false); }
  }

  async function markSold(product: Product) {
    setBusy(true); setMessage("");
    try {
      await snapArtApi(`/admin/products/${product.id}`, { method: "PATCH", body: JSON.stringify({ status: "sold" }) });
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setMessage(`${product.title} marked as sold.`);
    } catch { setMessage("Could not update this original."); } finally { setBusy(false); }
  }

  return (
    <section className="mt-16 border-t border-[var(--color-text-primary)]/20 pt-10" aria-labelledby="product-admin-title">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] opacity-70">One-of-one inventory</p><h2 id="product-admin-title" className="mt-1 text-3xl font-bold">Custom paintings</h2></div><button className={actionClass} disabled={busy} onClick={() => void loadProducts()}>{busy ? "Working…" : "Refresh products"}</button></div>
      {message && <p className="mb-5 font-semibold" role="status">{message}</p>}
      <form className="grid gap-4 border border-[var(--color-text-primary)]/20 bg-white/60 p-5 sm:grid-cols-2" onSubmit={addProduct}>
        <label className="grid gap-1 font-semibold">Title<input className={inputClass} name="title" required maxLength={180} /></label>
        <label className="grid gap-1 font-semibold">Price (VND)<input className={inputClass} name="price" type="number" min="0" step="1000" required /></label>
        <label className="grid gap-1 font-semibold sm:col-span-2">Image URL or /assets path<input className={inputClass} name="imageUrl" placeholder="/assets/images/my-painting.jpg" required /></label>
        <label className="grid gap-1 font-semibold sm:col-span-2">Additional image URLs <span className="font-normal opacity-70">(comma or new line separated)</span><textarea className={`${inputClass} min-h-20`} name="imageUrls" placeholder="/assets/images/my-painting-detail.jpg" /></label>
        <label className="grid gap-1 font-semibold sm:col-span-2">Description<textarea className={`${inputClass} min-h-24`} name="description" maxLength={5000} /></label>
        <button className={`${actionClass} w-fit bg-[var(--color-text-primary)] text-white hover:bg-[var(--color-text-primary)]/85`} type="submit" disabled={busy}>Add original</button>
      </form>
      {products.length > 0 && <ul className="mt-6 grid gap-3">{products.map((product) => <li className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-text-primary)]/15 py-3" key={product.id}><span><strong>{product.title}</strong> · {new Intl.NumberFormat("vi-VN").format(product.price)} VND</span><button className={actionClass} disabled={busy} onClick={() => void markSold(product)}>Mark sold</button></li>)}</ul>}
    </section>
  );
}
