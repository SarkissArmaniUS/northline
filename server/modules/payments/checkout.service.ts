import { localizePath, type Locale } from "@/i18n/config";
import { stripe } from "../../lib/stripe";
import { Order } from "../orders/order.model";
import { sizeSuffix } from "../products/attributes";
import { optionsSuffix } from "../products/options";
import { cancelPendingOrder, createPendingOrder, type Line } from "../orders/order.service";

export async function createCheckoutSession(
    lines: Line[],
    userId?: string,
    email?: string,
    locale: Locale = "en",
): Promise<string> {
    const order = await createPendingOrder(lines, userId);
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    try {
        const session = await stripe.checkout.sessions.create(
            {
                mode: "payment",
                locale,
                allowed_payment_method_types: ["card"],
                adaptive_pricing: { enabled: false },
                client_reference_id: order.id,
                ...(email ? { customer_email: email } : {}),
                metadata: { orderId: order.id },
                line_items: order.items.map((i) => ({
                    quantity: i.qty,
                    price_data: {
                        currency: order.currency,
                        unit_amount: i.unitPriceCents,
                        product_data: { name: `${i.name}${sizeSuffix(i.size)}${optionsSuffix(i.options)}` },
                    },
                })),
                success_url: `${appUrl}${localizePath(locale, "/checkout/success")}?session_id={CHECKOUT_SESSION_ID}`,
                cancel_url: `${appUrl}${localizePath(locale, "/cart")}`,
                expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
            },
            { idempotencyKey: `checkout-${order.id}` },
        );

        if (!session.url) throw new Error("Stripe returned no checkout URL");
        await Order.updateOne({ _id: order.id }, { stripeSessionId: session.id });
        return session.url;
    } catch (e) {
        await cancelPendingOrder(order.id);
        throw e;
    }
}