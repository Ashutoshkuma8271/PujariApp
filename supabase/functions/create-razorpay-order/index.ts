import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const token = request.headers.get('Authorization');
    if (!token) throw new Error('Unauthorized');
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: token } } });
    const { data: { user }, error: userError } = await client.auth.getUser();
    if (userError || !user) throw new Error('Unauthorized');
    const { bookingId } = await request.json();
    const { data: booking, error: bookingError } = await client.from('bookings').select('id, amount, payment_status').eq('id', bookingId).eq('bhakt_id', user.id).single();
    if (bookingError || !booking || booking.payment_status === 'paid') throw new Error('Booking is not available for payment');

    const keyId = Deno.env.get('RAZORPAY_KEY_ID');
    const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
    if (!keyId || !keySecret) throw new Error('Payment gateway is not configured');
    const auth = btoa(`${keyId}:${keySecret}`);
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST', headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: Math.round(Number(booking.amount) * 100), currency: 'INR', receipt: booking.id.slice(0, 40) }),
    });
    if (!response.ok) throw new Error('Unable to create payment order');
    const order = await response.json();
    return Response.json({ keyId, orderId: order.id, amount: order.amount, currency: order.currency }, { headers: corsHeaders });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400, headers: corsHeaders });
  }
});
