"use client";

import axios from "axios";

export default function CheckoutPage() {

  const handlePayment =
    async () => {

      const {
        data,
      } = await axios.post(
        "http://localhost:5000/api/payments/create-order",
        {
          amount: 1000,
        }
      );

      const options = {
        key:
          process.env
            .NEXT_PUBLIC_RAZORPAY_KEY,

        amount: data.amount,

        currency: "INR",

        name: "FitCraft",

        order_id: data.id,

        handler: (
          response: unknown
        ) => {
          console.log(
            response
          );
        },
      };

      const razorpay =
        new (
          window as unknown as {
            Razorpay: new (
              options: object
            ) => {
              open: () => void;
            };
          }
        ).Razorpay(options);

      razorpay.open();
    };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Checkout
      </h1>

      <button
        onClick={handlePayment}
        className="
        bg-green-600
        text-white
        px-5
        py-3
        rounded-lg
      "
      >
        Pay ₹1000
      </button>

    </div>
  );
}