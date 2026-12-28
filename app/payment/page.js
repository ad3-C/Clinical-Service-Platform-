'use client';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const SERVICE_PRICES = {
  consultation: 500,
  assessment: 800,
  treatment_session: 1000,
  tele_consultation: 400,
  long_term_plan_10: 9000, // 10 sessions package
  written_protocol: 1500,
};

export default function Payment({ searchParams }) {
  const patientId = searchParams?.patient;
  const [selectedService, setSelectedService] = useState('consultation');
  const [insurance, setInsurance] = useState({ has: false, provider: '', policyNo: '' });

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    const loaded = await loadRazorpay();
    if (!loaded) return alert('Razorpay SDK failed to load');

    const amount = SERVICE_PRICES[selectedService];

    // Create order from backend
    const response = await fetch('/api/create-order', {
      method: 'POST',
      body: JSON.stringify({ amount, patientId, service: selectedService }),
    });
    const order = await response.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
      amount: order.amount,
      currency: 'INR',
      name: 'Shubh Physiotherapy Healthcare Center',
      description: `${selectedService} - Patient ID: ${patientId}`,
      order_id: order.id,
      handler: async function (response) {
        // Verify payment on backend
        const verify = await fetch('/api/verify-payment', {
          method: 'POST',
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            patientId,
            service: selectedService,
          }),
        });

        if (verify.ok) {
          // Trigger WhatsApp notification to clinic
          await fetch('/api/notify-clinic', {
            method: 'POST',
            body: JSON.stringify({ patientId, service: selectedService, paymentId: response.razorpay_payment_id }),
          });
          alert('Payment Successful! Our team will contact you shortly.');
          window.location.href = `/workflow/${patientId}`;
        }
      },
      prefill: {
        name: 'Patient Name', // fetch from DB
        contact: '+91XXXXXXXXXX',
      },
      theme: { color: '#2563eb' },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-xl shadow-lg my-10">
      <h2 className="text-2xl font-bold mb-6">Payment Clearance</h2>

      <div className="space-y-4">
        <div>
          <label className="font-semibold">Select Service *</label>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full p-3 border rounded-lg mt-1"
          >
            {Object.entries(SERVICE_PRICES).map(([key, price]) => (
              <option key={key} value={key}>
                {key.replace(/_/g, ' ').toUpperCase()} - ₹{price}
              </option>
            ))}
          </select>
        </div>

        {/* Insurance Section */}
        <div className="border-t pt-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={insurance.has}
              onChange={(e) => setInsurance({ ...insurance, has: e.target.checked })}
            />
            <span>I have health insurance that may cover this service</span>
          </label>
          {insurance.has && (
            <div className="mt-3 space-y-2">
              <input
                placeholder="Insurance Provider"
                value={insurance.provider}
                onChange={(e) => setInsurance({ ...insurance, provider: e.target.value })}
                className="w-full p-2 border rounded"
              />
              <input
                placeholder="Policy Number"
                value={insurance.policyNo}
                onChange={(e) => setInsurance({ ...insurance, policyNo: e.target.value })}
                className="w-full p-2 border rounded"
              />
              <p className="text-xs text-gray-600">
                * Reimbursement will be processed as per your insurer's TPA. 
                You may need to pay upfront and claim later.
              </p>
            </div>
          )}
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-lg font-bold">Total: ₹{SERVICE_PRICES[selectedService]}</p>
        </div>

        <button
          onClick={handlePayment}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold"
        >
          Pay ₹{SERVICE_PRICES[selectedService]} via Razorpay
        </button>
      </div>
    </div>
  );
}
