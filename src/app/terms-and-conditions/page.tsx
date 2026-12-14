import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for shopping with Kashish.'
};

export default function TermsPage() {
  return (
    <>
      <h1 className="mb-8 text-center font-lora text-[clamp(32px,20px_+_2vw,40px)] font-bold text-darkPurple md:mb-12">
        Terms & Conditions
      </h1>
      <div className="space-y-6 text-[17px] leading-relaxed text-purple">
        <p>
          Welcome to Kashish. By accessing or using our website, you agree to the terms below.
          Please read them carefully before placing an order.
        </p>

        <section>
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">Orders & pricing</h2>
          <p className="mt-2">
            Product prices, availability, and descriptions are subject to change without notice. We
            reserve the right to refuse or cancel any order in case of pricing errors, stock issues,
            or suspected misuse.
          </p>
        </section>

        <section>
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">Payments</h2>
          <p className="mt-2">
            Orders are confirmed once payment is successfully completed through our checkout. Please
            ensure your contact and shipping details are accurate before placing an order.
          </p>
        </section>

        <section>
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">Shipping & delivery</h2>
          <p className="mt-2">
            Delivery timelines are estimates and may vary based on location, courier availability, or
            unforeseen delays. We will do our best to keep you informed about your order status.
          </p>
        </section>

        <section>
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">Returns & exchanges</h2>
          <p className="mt-2">
            Returns and exchanges are handled according to our Return Policy. Please review the
            Return Policy page for eligibility and process details.
          </p>
        </section>

        <section>
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">Contact</h2>
          <p className="mt-2">
            For questions about these terms or your order, please reach out through the contact
            details provided on our website.
          </p>
        </section>
      </div>
    </>
  );
}