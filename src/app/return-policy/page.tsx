import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Return Policy',
  description: 'Return and exchange policy for Kashish.'
};

export default function ReturnPolicyPage() {
  return (
    <>
      <h1 className="mb-8 text-center font-lora text-[clamp(32px,20px_+_2vw,40px)] font-bold text-darkPurple md:mb-12">
        Return Policy
      </h1>
      <div className="space-y-6 text-[17px] leading-relaxed text-purple">
        <p>
          We want you to love your purchase from Kashish. If something isn&apos;t right, we&apos;re here
          to help with a simple and fair return process.
        </p>

        <section>
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">Eligibility</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>Items must be unused, unwashed, and in original condition.</li>
            <li>Tags and packaging should be intact where applicable.</li>
            <li>Return requests should be raised within 7 days of delivery (or as applicable).</li>
          </ul>
        </section>

        <section>
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">Non-returnable items</h2>
          <p className="mt-2">
            For hygiene and quality reasons, some items may not be eligible for return. Final sale or
            discounted items may also be excluded, depending on the offer.
          </p>
        </section>

        <section>
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">How to request a return</h2>
          <p className="mt-2">
            Contact us with your order details and reason for return. Once approved, we&apos;ll share
            the next steps for pickup or return shipping.
          </p>
        </section>

        <section>
          <h2 className="font-lora text-2xl font-semibold text-darkPurple">Refunds & exchanges</h2>
          <p className="mt-2">
            After the returned item is received and inspected, we&apos;ll process the refund or
            exchange as per eligibility. Refund timelines may vary based on your payment method.
          </p>
        </section>
      </div>
    </>
  );
}