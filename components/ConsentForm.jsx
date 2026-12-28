'use client';
import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function ConsentForm({ patientId }) {
  const [consent, setConsent] = useState({
    treatment_consent: false,
    research_consent: false,
    medicolegal_accepted: false,
  });

  const medicolegalClause = `
MEDICOLEgal DECLARATION & INFORMED CONSENT

1. I, the patient/guardian, hereby consent to receive physiotherapy services from 
   Shubh Physiotherapy Healthcare Center, Jaipur-15.

2. I understand that treatment outcomes may vary and no guarantee of cure is implied.

3. I authorize the clinic to maintain my medical records for a minimum of 3 years 
   as per Indian medicolegal requirements.

4. I understand that my data will be processed in compliance with DPDP Act 2023 
   and DISHA guidelines for health data privacy.

5. I consent to tele-consultation and remote treatment protocols if clinically 
   appropriate, understanding the limitations of remote assessment.

6. I acknowledge that I have been informed of the fees, payment structure, and 
   insurance reimbursement options (if applicable).

7. I voluntarily opt-in/opt-out of future research use of my anonymized data.
  `;

  const handleConsent = async () => {
    if (!consent.treatment_consent || !consent.medicolegal_accepted) {
      alert('Treatment consent and medicolegal acceptance are mandatory.');
      return;
    }

    await supabase.from('consents').insert({
      patient_id: patientId,
      ...consent,
      ip_address: 'client_ip_here',
    });

    window.location.href = `/payment?patient=${patientId}`;
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white rounded-xl shadow-lg my-10">
      <h2 className="text-2xl font-bold mb-4">Informed Consent & Medicolegal Declaration</h2>

      <div className="bg-gray-50 p-6 rounded-lg mb-6 max-h-96 overflow-y-auto text-sm whitespace-pre-line">
        {medicolegalClause}
      </div>

      <div className="space-y-4">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={consent.treatment_consent}
            onChange={(e) => setConsent({ ...consent, treatment_consent: e.target.checked })}
            className="mt-1"
          />
          <span>I have read and agree to the treatment consent above. *</span>
        </label>

        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={consent.medicolegal_accepted}
            onChange={(e) => setConsent({ ...consent, medicolegal_accepted: e.target.checked })}
            className="mt-1"
          />
          <span>I accept the medicolegal declaration and data privacy terms. *</span>
        </label>

        <label className="flex items-start gap-3 bg-blue-50 p-3 rounded">
          <input
            type="checkbox"
            checked={consent.research_consent}
            onChange={(e) => setConsent({ ...consent, research_consent: e.target.checked })}
            className="mt-1"
          />
          <span>
            <strong>Optional:</strong> I consent to my anonymized data being used for 
            future research purposes (ethical committee approved studies only).
          </span>
        </label>
      </div>

      <button
        onClick={handleConsent}
        className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold"
      >
        Proceed to Payment →
      </button>
    </div>
  );
}
