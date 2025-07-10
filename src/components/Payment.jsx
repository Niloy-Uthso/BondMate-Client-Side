import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React from 'react';
import Checkout from '../pages/Checkout';

const stripePromise = loadStripe(import.meta.env.VITE_payment_key);

const Payment = () => {

    
    return (
         <Elements  stripe={stripePromise}>

               <Checkout></Checkout>
         </Elements>
    );
};

export default Payment;