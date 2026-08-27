import { useRef } from "react";
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";
import { createCheckoutSession } from "@/lib/payments.functions";

interface Props {
  priceId: string;
  quantity?: number;
  customerEmail?: string;
  userId?: string;
  returnUrl?: string;
}

export function StripeEmbeddedCheckout({ priceId, quantity, customerEmail, userId: _userId, returnUrl }: Props) {
  // Captured from the created session so we can substitute Stripe's
  // {CHECKOUT_SESSION_ID} placeholder ourselves when we redirect.
  const sessionIdRef = useRef<string | null>(null);
  const redirectedRef = useRef(false);

  const targetUrl = returnUrl || (typeof window !== "undefined" ? window.location.href : "/");

  const fetchClientSecret = async (): Promise<string> => {
    const result = await createCheckoutSession({
      data: {
        priceId,
        quantity,
        customerEmail,
        returnUrl: targetUrl,
        environment: getStripeEnvironment(),
      },
    });
    if ("error" in result) throw new Error(result.error);
    if (!result.clientSecret) throw new Error("Stripe did not return a client secret");
    sessionIdRef.current = result.sessionId ?? null;
    return result.clientSecret;
  };

  // Fires when the payment completes without an off-site redirect (cards, Link,
  // wallets). Stripe leaves the customer on the completed form in that case, so
  // we perform the navigation to the return URL ourselves.
  const onComplete = () => {
    if (redirectedRef.current) return;
    redirectedRef.current = true;
    const dest = targetUrl.replace("{CHECKOUT_SESSION_ID}", sessionIdRef.current ?? "");
    try {
      window.location.replace(dest);
    } catch {
      window.location.href = dest;
    }
  };

  return (
    <div id="checkout">
      <EmbeddedCheckoutProvider stripe={getStripe()} options={{ fetchClientSecret, onComplete }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}
