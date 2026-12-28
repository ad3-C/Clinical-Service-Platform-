'use client';
import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function Register() {
  const [step, setStep] = useState(1); // 1: details, 2: OTP, 3: done
  const [formData, setFormData] = useState({
    full_name: '',
    mobile: '',
    reference_name: '',
  });
  const [otp, setOtp] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step === 1) {
      // Send OTP via Supabase Auth or Twilio
      const { error } = await supabase.auth.signInWithOtp({
        phone: `+91${formData.mobile}`,
      });
      if (!error) setStep(2);
    } else if (step === 2) {
      // Verify OTP
      const { data, error } = await supabase.auth.verifyOtp({
        phone: `+91${formData.mobile}`,
        token: otp,
        type: 'sms',
      });
      if (!error) {
        // Save patient record
        await supabase.from('patients').insert({
          ...formData,
          mobile_verified: true,
        });
        setStep(3);
        setTimeout(() => (window.location.href = '/consent'), 2000);
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Patient Registration</h2>

      {step === 1 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name *"
            required
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="tel"
            placeholder="Mobile Number (10 digits) *"
            required
            pattern="[0-9]{10}"
            value={formData.mobile}
            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Reference Name (Optional)"
            value={formData.reference_name}
            onChange={(e) => setFormData({ ...formData, reference_name: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg">
            Send OTP
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-gray-600">OTP sent to +91{formData.mobile}</p>
          <input
            type="text"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-3 border rounded-lg"
          />
          <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg">
            Verify & Continue
          </button>
        </form>
      )}

      {step === 3 && (
        <div className="text-center">
          <p className="text-green-600 text-xl font-bold">✓ Mobile Verified!</p>
          <p className="mt-2 text-gray-600">Redirecting to consent form...</p>
        </div>
      )}
    </div>
  );
}
