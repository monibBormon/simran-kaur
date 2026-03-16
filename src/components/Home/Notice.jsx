import { CreditCard } from "lucide-react";

function Notice() {
  return (
    <section className="bg-indigo-50 py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <CreditCard className="text-indigo-900" size={40} />
          <div>
            <p className="font-medium text-indigo-900 text-lg">
              Secure Payments via PayPal & Card
            </p>
            <p className="text-sm text-indigo-700">
              All bookings are final and non-refundable.
            </p>
          </div>
        </div>
        <div className="flex gap-4 opacity-80">
          {/* Payment Icons Placeholder */}
          <div className="w-12 h-8 bg-white rounded border flex items-center justify-center text-[10px] font-bold text-stone-700">
            VISA
          </div>
          <div className="w-12 h-8 bg-white rounded border flex items-center justify-center text-[10px] font-bold text-stone-700">
            PAYPAL
          </div>
        </div>
      </div>
    </section>
  );
}

export default Notice;
