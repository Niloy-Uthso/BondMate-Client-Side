import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import useAuth from "../hooks/useAuth";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import Swal from "sweetalert2";
import useAxiosSecure from "../hooks/useAxiosSecure";

const Checkout = () => {
  const { biodataId } = useParams();
  const { user } = useAuth();
  const stripe = useStripe();
  const elements = useElements();
const axiosSecure=useAxiosSecure()
  const [error, setError] = useState("");

const [clientSecret, setClientSecret] = useState("");
const [processing, setProcessing] = useState(false);
const [transactionId, setTransactionId] = useState("");
  
 
  const [biodata, setBiodata] = useState(null);

  useEffect(() => {
    const fetchBiodata = async () => {
      try {
        const res = await axiosSecure.get(`/biodata/${biodataId}`);
        setBiodata(res.data);
      } catch (err) {
        console.error("Failed to fetch biodata:", err);
      }
    };

    if (biodataId) {
      fetchBiodata();
    }
  }, [biodataId, axiosSecure]);

useEffect(() => {
  const createPaymentIntent = async () => {
    const res = await axiosSecure.post("/create-payment-intent", {
      price: 5, // USD
    });
    // console.log(res)
    setClientSecret(res.data.clientSecret);
  };

  createPaymentIntent();
}, [axiosSecure]);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!stripe || !elements) return;

  const card = elements.getElement(CardElement);
  if (!card) return;

  setProcessing(true);

  const { paymentMethod, error: paymentMethodError } = await stripe.createPaymentMethod({
    type: "card",
    card,
  });

  if (paymentMethodError) {
    setError(paymentMethodError.message);
    setProcessing(false);
    return;
  }

  const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
    payment_method: {
      card,
      billing_details: {
        email: user?.email || "anonymous",
      },
    },
  });

  if (confirmError) {
    setError(confirmError.message);
    setProcessing(false);
    return;
  }

  if (paymentIntent.status === "succeeded") {
    setTransactionId(paymentIntent.id);
    Swal.fire({
      title: "Payment Successful",
      text: "Your request is submitted for admin approval!",
      icon: "success",
    });

    // TODO: Save contact request to DB here if needed.
    await axiosSecure.post("/contact-requests", {
  biodataId: biodata.biodataId,
  userEmail: user.email,
  transactionId: paymentIntent.id,
  status: "pending",
  requestedbioname: biodata.name
});

await axiosSecure.patch("/revenue/increment", {
    amount: 5
  });

await axiosSecure.patch(`/users/request-biodata/${user.email}`, {
  biodataId: biodata.biodataId,
});



  }

  setProcessing(false);
};
  
 

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-pink-50 to-white">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl bg-white shadow p-6 sm:p-8 md:p-10 rounded-md">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-red-600">
          Checkout - Request Contact Info
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Biodata ID */}
          <div>
            <label className="block mb-1 font-medium text-sm sm:text-base">
              Biodata ID
            </label>
            <input
              type="text"
              value={biodata?.biodataId}
              readOnly
              className="w-full border px-4 py-2 rounded bg-gray-100 text-sm sm:text-base"
            />
          </div>

          {/* User Email */}
          <div>
            <label className="block mb-1 font-medium text-sm sm:text-base">
              Your Email
            </label>
            <input
              type="email"
              value={user?.email || ""}
              readOnly
              className="w-full border px-4 py-2 rounded bg-gray-100 text-sm sm:text-base"
            />
          </div>

          {/* Card Element */}
          <div>
            <label className="block mb-1 font-medium text-sm sm:text-base">
              Card Information
            </label>
            <div className="border p-3 rounded">
              <CardElement
                options={{
                  style: {
                    base: {
                      fontSize: "16px",
                      color: "#424770",
                      "::placeholder": {
                        color: "#aab7c4",
                      },
                    },
                    invalid: {
                      color: "#9e2146",
                    },
                  },
                }}
              />
            </div>
          </div>

          {/* Submit */}
        <button
  disabled={!stripe || !clientSecret || processing}
  type="submit"
  className="w-full bg-red-600 text-white py-2 sm:py-3 rounded hover:bg-red-700 transition text-sm sm:text-base font-semibold"
>
  {processing ? "Processing..." : "Pay & Request Contact Info"}
</button>

          {error && <p className="text-red-500">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default Checkout;
