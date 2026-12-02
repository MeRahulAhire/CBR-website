export const meta = () => [
  { title: "Terms and Policies | Cloud Blender Render" },
  {
    name: "description",
    content: "Terms, refunds, digital delivery, and privacy for Cloud Blender Render's Runpod credit offers and 3D rendering consultancy.",
  },
];

export default function Policies() {
  return (
    <main className="policy-page">
      <div className="policy-content">
        <a className="policy-home" href="/">Cloud Blender Render</a>
        <h1>Terms and Policies</h1>
        <nav className="policy-navigation" aria-label="On this page">
          <a href="#terms">Terms and Conditions</a>
          <a href="#refunds">Refunds and Cancellations</a>
          <a href="#delivery">Digital Delivery</a>
          <a href="#privacy">Privacy</a>
          <a href="#contact">Contact</a>
        </nav>

        <section id="terms">
          <h2>Terms and Conditions</h2>
          <p>Cloud Blender Render is an open-source project. This website introduces the project and explains how to deploy it on Runpod. Rahul Ahire operates this website and handles the paid offers described here.</p>
          <p>You can buy GPU credits directly from Runpod. When I have spare Runpod credits, I may offer you a coupon to redeem on Runpod. I also offer 3D rendering consultancy by arrangement. I quote each offer individually based on what you need and what is available.</p>
          <p>Before you pay, we’ll agree on the price, what’s included, and when you’ll receive it. I’ll send you a payment link or direct you to a separate payment page for the agreed amount. I also consider requests from outside India, subject to payment availability. Purchases you make directly from Runpod are subject to Runpod’s terms and billing policies.</p>
        </section>

        <section id="refunds">
          <h2>Refund and Cancellation Policy</h2>
          <p>If you want to cancel, email me before we finalise the deal. Once we’ve finalised the deal, payments are non-refundable for a change of mind.</p>
          <p>If you paid in advance and I can’t fulfil the agreed order, I’ll refund your advance. I’ll aim to return the full amount. Payment processor charges may apply and could affect the amount you receive. The time it takes for a refund to appear depends on the payment processor and your bank.</p>
          <p>If you believe you were charged twice or there’s a problem with your payment, email me with your transaction reference so I can check. This policy does not limit any rights you have under applicable law.</p>
        </section>

        <section id="delivery">
          <h2>Digital Delivery</h2>
          <p>I’ll send Runpod coupons electronically using the contact details we agreed on. You redeem the coupon in your Runpod account. If your order includes consultancy, we’ll agree on the scope, format, and timing before payment. Orders are fulfilled digitally, so there’s no physical shipping or return process.</p>
        </section>

        <section id="privacy">
          <h2>Privacy Policy</h2>
          <p>You can browse this website without creating an account. If you email me about an offer or a payment, I use the information you share to respond, arrange delivery, or help resolve your request.</p>
          <p>Payment details are entered on the payment provider’s page. The provider may collect and retain information needed to process the transaction under its own privacy policy. This website does not collect or store your card or bank details.</p>
          <p>The deployment guide embeds a YouTube video. YouTube may receive browser or device information when the video loads. Runpod handles the information you provide directly to it, including information you submit when redeeming a coupon or using its platform.</p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>
            Rahul Ahire<br />
            GSTIN 27CVFPA4035H1ZW<br />
            D408, Aura County, Ubale Nagar, Wagholi, Pune, 412207
          </p>
          <p>For questions about an offer, order, refund, or privacy, email <a href="mailto:info@rahulahire.com">info@rahulahire.com</a>.</p>
        </section>
      </div>
    </main>
  );
}
