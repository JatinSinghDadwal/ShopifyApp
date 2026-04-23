import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — LumenCart" },
      { name: "description", content: "Review items in your cart and proceed to checkout." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, subtotal, count, clear } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal > 0 ? (subtotal > 75 ? 0 : 6.99) : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Your cart</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {count === 0 ? "Your cart is empty." : `${count} item${count > 1 ? "s" : ""} in your cart.`}
      </p>

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
            <ShoppingBag className="h-7 w-7 text-accent-foreground" />
          </div>
          <p className="text-lg font-medium">Nothing here yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Browse the catalog and add some favorites.</p>
          <Button className="mt-6" onClick={() => navigate({ to: "/" })}>Continue shopping</Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3">
            {items.map(({ product, qty }) => (
              <div key={product.id} className="flex gap-4 rounded-2xl border border-border/60 bg-card p-3 shadow-[var(--shadow-card)] sm:p-4">
                <img src={product.image} alt={product.name} className="h-24 w-24 rounded-xl object-cover sm:h-28 sm:w-28" />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-medium leading-tight">{product.name}</h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">{product.category}</p>
                    </div>
                    <button
                      onClick={() => remove(product.id)}
                      className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-border">
                      <button onClick={() => setQty(product.id, qty - 1)} className="p-2 hover:bg-accent rounded-l-full" aria-label="Decrease">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm tabular-nums">{qty}</span>
                      <button onClick={() => setQty(product.id, qty + 1)} className="p-2 hover:bg-accent rounded-r-full" aria-label="Increase">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold tabular-nums">${(product.price * qty).toFixed(2)}</div>
                      <div className="text-xs text-muted-foreground">${product.price.toFixed(2)} each</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex justify-between pt-2">
              <Button variant="ghost" onClick={clear}>Clear cart</Button>
              <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Continue shopping</Link>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-border/60 bg-card p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="tabular-nums">${subtotal.toFixed(2)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd className="tabular-nums">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Tax (8%)</dt><dd className="tabular-nums">${tax.toFixed(2)}</dd></div>
            </dl>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-base font-semibold">
              <span>Total</span>
              <span className="tabular-nums">${total.toFixed(2)}</span>
            </div>
            <Button className="mt-6 w-full" size="lg" onClick={() => navigate({ to: "/checkout" })}>
              Proceed to checkout
            </Button>
            {subtotal < 75 && (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Add ${(75 - subtotal).toFixed(2)} more for free shipping.
              </p>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}