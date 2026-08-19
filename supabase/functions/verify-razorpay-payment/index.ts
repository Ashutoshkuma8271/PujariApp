import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };

async function hmacHex(value: string, secret: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value)))].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const token = request.headers.get('Authorization');
    if (!token) throw new Error('Unauthorized');
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: token } } });
    const { data: { user }, error: userError } = await client.auth.getUser();
    if (userError || !user) throw new Error('Unauthorized');
    const { bookingId, razorpay_payment_id, razorpay_order_id, razorpay_signature, method } = await request.json();
    const secret = Deno.env.get('RAZORPAY_KEY_SECRET');
    if (!secret || !razorpay_payment_id || !razorpay_order_id || !razorpay_signature) throw new Error('Invalid payment response');
    if (await hmacHex(`${razorpay_order_id}|${razorpay_payment_id}`, secret) !== razorpay_signature) throw new Error('Payment signature verification failed');
    const { data: booking, error } = await client.from('bookings').update({ status: 'confirmed', payment_status: 'paid', payment_provider: 'razorpay', payment_reference: razorpay_payment_id, payment_method: method }).eq('id', bookingId).eq('bhakt_id', user.id).select().single();
    if (error) throw error;
    return Response.json({ booking }, { headers: corsHeaders });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400, headers: corsHeaders });
  }
});
