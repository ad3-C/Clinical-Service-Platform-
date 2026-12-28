import { NextResponse } from 'next/server';

export async function POST(request) {
  const { patientId, service, paymentId } = await request.json();

  // Using WhatsApp Business API (Twilio or Meta Cloud API)
  const message = `
🔔 NEW REGISTRATION & PAYMENT

Patient ID: ${patientId}
Service: ${service}
Payment ID: ${paymentId}
Amount: ₹${SERVICE_PRICES[service]}
Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

Please initiate the SOP workflow.
- Shubh Physiotherapy Healthcare Center, Jaipur-15
  `;

  // Send to clinic admin WhatsApp
  await fetch(`https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_ID}/messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: process.env.CLINIC_ADMIN_MOBILE, // e.g., +91XXXXXXXXXX
      type: 'text',
      text: { body: message },
    }),
  });

  return NextResponse.json({ success: true });
}
