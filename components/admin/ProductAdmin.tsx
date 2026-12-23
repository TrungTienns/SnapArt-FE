"use client";

import { useEffect, useState, type FormEvent } from "react";
import { snapArtApi, SnapArtApiError } from "@/lib/snapart-api";

type Product = { id: string; title: string; description: string; price: number; imageUrl: string; imageUrls?: string[]; status: "available" | "sold" };
const inputClass = "min-w-0 min-h-11 rounded-sm border border-current bg-white px-3 py-2 text-base";
const actionClass = "inline-flex min-h-11 items-center rounded-full border border-current px-4 py-1 text-sm font-semibold hover:bg-[var(--color-surface-raised)] disabled:opacity-50";
const money = new Intl.NumberFormat("vi-VN");

export function ProductAdmin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadProducts(showError = true) {
    try {
      const result = await snapArtApi<{ products: Product[] }>("/admin/products");
      setProducts(result.products);
      if (showError) setMessage("");
    } catch (cause) {
      if (showError) setMessage(cause instanceof SnapArtApiError && cause.status === 401 ? "Sign in above first, then refresh the product shelf." : "Could not load products.");
    }
  }

  useEffect(() => {
    const bootstrap = window.setTimeout(() => void loadProducts(false), 0);
    const handleLogin = () => void loadProducts(false);
    const handleLogout = () => { setProducts([]); setEditing(null); };
    window.addEventListener("snapart-admin-authenticated", handleLogin);
    window.addEventListener("snapart-admin-logged-out", handleLogout);
    return () => {
      window.clearTimeout(bootstrap);
      window.removeEventListener("snapart-admin-authenticated", handleLogin);
      window.removeEventListener("snapart-admin-logged-out", handleLogout);
    };
  }, []);

  async function uploadFiles(files: FileList | null) {
    if (!files?.length) return [];
    const body = new FormData();
    Array.from(files).forEach((file) => body.append("files", file));
    const result = await snapArtApi<{ urls: string[] }>("/admin/products/images", { method: "POST", body });
    return result.urls;
  }

  async function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true); setMessage("");
    try {
      const uploadedUrls = await uploadFiles((form.elements.namedItem("files") as HTMLInputElement | null)?.files ?? null);
      const manualUrls = String(data.get("imageUrls") ?? "").split(/[,\n]/).map((value) => value.trim()).filter(Boolean);
      const imageUrl = String(data.get("imageUrl") ?? "").trim() || uploadedUrls[0] || editing?.imageUrl || "";
      const imageUrls = [...uploadedUrls, ...manualUrls.filter((url) => !uploadedUrls.includes(url))];
      const payload = { title: data.get("title"), description: data.get("description"), price: data.get("price"), status: data.get("status") ?? "available", imageUrl, ...(imageUrls.length ? { imageUrls } : {}) };
      if (editing) {
        await snapArtApi(`/admin/products/${editing.id}`, { method: "PATCH", body: JSON.stringify(payload) });
        setMessage("Original updated.");
      } else {
        await snapArtApi("/admin/products", { method: "POST", body: JSON.stringify(payload) });
        setMessage("Original added to the shelf.");
      }
      setEditing(null); form.reset(); await loadProducts(false);
    } catch (cause) {
      setMessage(cause instanceof SnapArtApiError ? cause.message : "Could not save this original.");
    } finally { setBusy(false); }
  }

  async function removeProduct(product: Product) {
    if (!window.confirm(`Delete “${product.title}”? This cannot be undone.`)) return;
    setBusy(true); setMessage("");
    try {
      await snapArtApi(`/admin/products/${product.id}`, { method: "DELETE" });
      setProducts((current) => current.filter((item) => item.id !== product.id));
      if (editing?.id === product.id) setEditing(null);
      setMessage("Original deleted.");
    } catch (cause) { setMessage(cause instanceof SnapArtApiError ? cause.message : "Could not delete this original."); } finally { setBusy(false); }
  }

  return (
    <section className="mt-16 border-t border-[var(--color-text-primary)]/20 pt-10" aria-labelledby="product-admin-title">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] opacity-70">One-of-one inventory</p><h2 id="product-admin-title" className="mt-1 text-3xl font-bold">Custom paintings</h2></div><button className={actionClass} disabled={busy} onClick={() => { setBusy(true); void loadProducts(true).finally(() => setBusy(false)); }}>{busy ? "Working…" : "Refresh products"}</button></div>
      {message && <p className="mb-5 font-semibold" role="status">{message}</p>}
      <form key={editing?.id ?? "new"} className="grid gap-4 border border-[var(--color-text-primary)]/20 bg-white/60 p-5 sm:grid-cols-2" onSubmit={(event) => void saveProduct(event)}>
        <label className="grid gap-1 font-semibold">Title<input className={inputClass} name="title" defaultValue={editing?.title ?? ""} required maxLength={180} /></label>
        <label className="grid gap-1 font-semibold">Price (VND)<input className={inputClass} name="price" type="number" min="0" step="1000" defaultValue={editing?.price ?? ""} required /></label>
        <label className="grid gap-1 font-semibold sm:col-span-2">Main image URL or /assets path<input className={inputClass} name="imageUrl" defaultValue={editing?.imageUrl ?? ""} placeholder="https://… or /assets/images/my-painting.jpg" /></label>
        <label className="grid gap-1 font-semibold sm:col-span-2">Upload images <span className="font-normal opacity-70">JPG, PNG or WebP · up to 8 MB each</span><input className="min-h-11 rounded-sm border border-current bg-white px-3 py-2" name="files" type="file" accept="image/jpeg,image/png,image/webp" multiple /></label>
        <label className="grid gap-1 font-semibold sm:col-span-2">Additional image URLs <span className="font-normal opacity-70">(comma or new line separated)</span><textarea className={`${inputClass} min-h-20`} name="imageUrls" defaultValue={editing?.imageUrls?.join("\n") ?? ""} placeholder="https://…" /></label>
        <label className="grid gap-1 font-semibold">Status<select className={inputClass} name="status" defaultValue={editing?.status ?? "available"}><option value="available">Available</option><option value="sold">Sold</option></select></label>
        <label className="grid gap-1 font-semibold sm:col-span-2">Description<textarea className={`${inputClass} min-h-24`} name="description" defaultValue={editing?.description ?? ""} maxLength={5000} /></label>
        <div className="flex flex-wrap gap-3"><button className={`${actionClass} bg-[var(--color-text-primary)] text-white hover:bg-[var(--color-text-primary)]/85`} type="submit" disabled={busy}>{editing ? "Save changes" : "Add original"}</button>{editing && <button className={actionClass} type="button" disabled={busy} onClick={() => setEditing(null)}>Cancel edit</button>}</div>
      </form>
      {products.length > 0 && <ul className="mt-6 grid gap-3">{products.map((product) => <li className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-text-primary)]/15 py-3" key={product.id}><span><strong>{product.title}</strong> · {money.format(product.price)} VND · <span className="capitalize">{product.status}</span></span><span className="flex flex-wrap gap-2"><button className={actionClass} disabled={busy} onClick={() => setEditing(product)}>Edit</button><button className={actionClass} disabled={busy} onClick={() => void removeProduct(product)}>Delete</button></span></li>)}</ul>}
    </section>
  );
}
