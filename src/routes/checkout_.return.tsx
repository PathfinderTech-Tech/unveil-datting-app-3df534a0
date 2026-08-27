import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { UnveilNav } from "@/components/UnveilNav";
import { Check } from "lucide-react";
import PremiumSuccessOverlay from "@/components/PremiumSuccessOverlay";

type ProductKey = "premium" | "premium_quarterly" | "premium_annual" | "message_pass" | "message_pass_2w";

export const Route = createFileRoute("/checkout_/return")({
  head: () => ({ meta: [{ title: "Payment Complete — UNVEIL" }] }),
  validateSearch: (s: Record<string, unknown>): { session_id?: string; product?: ProductKey; returnTo?: string } => ({
    session_id: typeof s.session_id === "string" ? s.session_id : undefined,
    product: (["premium","premium_quarterly","premium_annual","message_pass","message_pass_2w"].includes(s.product as string))
      ? (s.product as ProductKey) : undefined,
    returnTo: typeof s.returnTo === "string" && s.returnTo.startsWith("/") ? s.returnTo : undefined,
  }),
  component: CheckoutReturn,
});

const SUCCESS_BANNER: Record<ProductKey, string> = {
  message_pass: "Your 24-Hour Pass is now active.",
  message_pass_2w: "Your 2-Week Pass is now active.",
  premium: "Your Premium membership is now active.",
  premium_quarterly: "Your Premium membership is now active.",
  premium_annual: "Your Premium membership is now active.",
};

function destinationLabel(dest: string): string {
  if (dest.startsWith("/chat")) return "Returning you to your conversation…";
  if (dest.startsWith("/match")) return "Returning you to the match…";
  if (dest.startsWith("/messages")) return "Returning you to your messages…";
  if (dest.startsWith("/profile")) return "Returning you to your profile…";
  if (dest.startsWith("/passport")) return "Returning you to your passport…";
  if (dest.startsWith("/premium") || dest.startsWith("/manage-subscription"))
    return "Returning you to membership…";
  return "Returning you to where you left off…";
}

function resolveDestination(product?: ProductKey, returnTo?: string): string {
  if (returnTo?.startsWith("/")) return returnTo;

  try {
    const stored = localStorage.getItem("unveil:checkoutReturn");
    if (stored?.startsWith("/")) return stored;
  } catch { /* ignore quota / privacy errors */ }

  if (product === "message_pass" || product === "message_pass_2w") return "/messages";

  return "/manage-subscription";
}

function goTo(dest: string) {
  try {
    window.location.replace(dest);
  } catch {
    window.location.href = dest;
  }
}

function CheckoutReturn() {
  const { session_id, product, returnTo } = Route.useSearch() as {
    session_id?: string;
    product?: ProductKey;
    returnTo?: string;
  };
  const [dest, setDest] = useState("/manage-subscription");
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayDone, setOverlayDone] = useState(false);

  // session_id = Stripe completed checkout; product alone is not proof of payment.
  const shouldRedirect = Boolean(session_id);
  const shouldCelebrate = Boolean(session_id && product);
  // Pass overlay first; thank-you + Continue only after celebration finishes.
  const showThankYou = !shouldCelebrate || overlayDone;

  useEffect(() => {
    setDest(resolveDestination(product, returnTo));
  }, [product, returnTo]);

  useEffect(() => {
    if (!shouldCelebrate || !product) return;
    setShowOverlay(true);
    toast.success(SUCCESS_BANNER[product]);
  }, [shouldCelebrate, product]);

  useEffect(() => {
    if (!shouldRedirect) return;
    try { localStorage.removeItem("unveil:checkoutReturn"); } catch { /* ignore */ }
  }, [shouldRedirect]);

  // No celebration overlay — auto-redirect after brief confirmation.
  useEffect(() => {
    if (!shouldRedirect || shouldCelebrate) return;
    const hard = setTimeout(() => goTo(dest), 2200);
    return () => clearTimeout(hard);
  }, [shouldRedirect, shouldCelebrate, dest]);

  const message = session_id
    ? (product ? SUCCESS_BANNER[product] : "Your purchase is confirmed.")
    : "Welcome to UNVEIL.";

  return (
    <div className="min-h-screen">
      {showOverlay && product && !overlayDone && (
        <PremiumSuccessOverlay
          product={product}
          duration={2000}
          onComplete={() => setOverlayDone(true)}
        />
      )}
      {showThankYou && (
        <>
          <UnveilNav />
          <section className="mx-auto max-w-2xl px-5 py-20 text-center">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-hero text-primary-foreground shadow-glow">
              <Check className="h-7 w-7" />
            </div>
            <h1 className="mt-6 font-display text-4xl font-light">Thank you for your payment</h1>
            <p className="mx-auto mt-3 max-w-md text-base text-foreground/85">{message}</p>
            {shouldRedirect && (
              <p className="mt-6 text-xs text-muted-foreground">{destinationLabel(dest)}</p>
            )}
            <button
              type="button"
              onClick={() => goTo(dest)}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-hero px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow"
            >
              Continue now
            </button>
          </section>
        </>
      )}
    </div>
  );
}
