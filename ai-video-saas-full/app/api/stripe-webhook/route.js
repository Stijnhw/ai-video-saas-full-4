import Stripe from "stripe";

export async function POST(req) {
  const body = await req.text(); // raw body
  const signature = req.headers.get("stripe-signature");

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("❌ Webhook signature verification failed.", err.message);
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  // PRICE-ID MAPPING
  const priceMap = {
    [process.env.STARTER_PRICE_ID]: "starter",
    [process.env.PRO_PRICE_ID]: "pro",
    [process.env.UNLIMITED_PRICE_ID]: "unlimited",
  };

  try {
    switch (event.type) {
      case "checkout.session.completed":
        console.log("Checkout complete:", event.data.object.customer);
        break;

      case "customer.subscription.created":
      case "customer.subscription.updated":
        const subscription = event.data.object;
        console.log("Subscription updated");

        break;

      case "customer.subscription.deleted":
        console.log("Subscription cancelled");
        break;
    }

    return new Response("Webhook received", { status: 200 });
  } catch (error) {
    console.error("❌ Webhook error:", error);
    return new Response(`Webhook error: ${error.message}`, { status: 400 });
  }
}