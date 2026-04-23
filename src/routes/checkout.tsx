import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2, CreditCard, Lock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — LumenCart" },
      { name: "description", content: "Complete your order securely." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { user } = useAuth();
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "", email: "", address: "", city: "", zip: "", card: "", exp: "", cvc: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      toast.info("Please sign in to checkout.");
      navigate({ to: "/login" });
    }
  }, [user, navigate]);

  const shipping = subtotal > 0 ? (subtotal > 75 ? 0 : 6.99) : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }
    setSubmitting(true);
    // Simulated network call
    setTimeout(() => {
      const id = "ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      setDone(id);
      clear();
      setSubmitting(false);
    }, 1200);
  };

  if (!user) return null;

  if (done) {
    return (
      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl flex-col items-center justify-center px-4 py-16 text-center md:px-6">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">Order confirmed!</h1>
        <p className="mt-2 text-muted-foreground">
          Thanks {user.username}. Your order <span className="font-mono font-medium text-foreground">{done}</span> is on its way.
        </p>
        <Button asChild className="mt-8" size="lg">
          <Link to="/">Back to shop</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
      <p className="mt-1 text-sm text-muted-foreground inline-flex items-center gap-1.5">
        <Lock className="h-3.5 w-3.5" /> Demo checkout — no real payment is processed.
      </p>

      <form onSubmit={placeOrder} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-lg font-semibold">Shipping details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="name">Full name</Label><Input id="name" required value={form.name} onChange={update("name")} /></div>
              <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" required value={form.email} onChange={update("email")} /></div>
              <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="address">Address</Label><Input id="address" required value={form.address} onChange={update("address")} /></div>
              <div className="space-y-1.5"><Label htmlFor="city">City</Label><Input id="city" required value={form.city} onChange={update("city")} /></div>
              <div className="space-y-1.5"><Label htmlFor="zip">ZIP</Label><Input id="zip" required value={form.zip} onChange={update("zip")} /></div>
            </div>
          </section>

          <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-lg font-semibold inline-flex items-center gap-2"><CreditCard className="h-5 w-5" /> Payment</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="card">Card number</Label><Input id="card" inputMode="numeric" placeholder="4242 4242 4242 4242" required value={form.card} onChange={update("card")} /></div>
              <div className="space-y-1.5"><Label htmlFor="exp">Expiry</Label><Input id="exp" placeholder="MM/YY" required value={form.exp} onChange={update("exp")} /></div>
              <div className="space-y-1.5"><Label htmlFor="cvc">CVC</Label><Input id="cvc" inputMode="numeric" placeholder="123" required value={form.cvc} onChange={update("cvc")} /></div>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-border/60 bg-card p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-lg font-semibold">Order summary</h2>
          <ul className="mt-4 space-y-3 max-h-72 overflow-auto pr-1">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="flex gap-3">
                <img src={product.image} alt={product.name} className="h-14 w-14 rounded-md object-cover" />
                <div className="flex-1 text-sm">
                  <div className="line-clamp-1 font-medium">{product.name}</div>
                  <div className="text-xs text-muted-foreground">Qty {qty}</div>
                </div>
                <div className="text-sm tabular-nums">${(product.price * qty).toFixed(2)}</div>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="tabular-nums">${subtotal.toFixed(2)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd className="tabular-nums">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Tax</dt><dd className="tabular-nums">${tax.toFixed(2)}</dd></div>
          </dl>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-base font-semibold">
            <span>Total</span><span className="tabular-nums">${total.toFixed(2)}</span>
          </div>
          <Button type="submit" size="lg" className="mt-6 w-full" disabled={submitting || items.length === 0}>
            {submitting ? "Placing order…" : `Pay $${total.toFixed(2)}`}
          </Button>
        </aside>
      </form>
    </main>
  );
}