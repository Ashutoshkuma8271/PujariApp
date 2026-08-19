import { supabase } from './supabaseClient';

const RAZORPAY_SCRIPT = 'https://checkout.razorpay.com/v1/checkout.js';

function loadRazorpay() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement('script');
    script.src = RAZORPAY_SCRIPT;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Unable to load the secure payment gateway. Please try again.'));
    document.body.appendChild(script);
  });
}

export async function payForBooking({ booking, customer, method }) {
  try {
    await loadRazorpay();
  } catch (error) {
    throw new Error(error.message || 'Unable to load the secure payment gateway. Please try again.');
  }

  if (!window.Razorpay) {
    throw new Error('The payment gateway is not available right now. Please try again later.');
  }

  const { data: order, error: orderError } = await supabase.functions.invoke('create-razorpay-order', { body: { bookingId: booking.id } });
  if (orderError) throw orderError;

  return new Promise((resolve, reject) => {
    const checkout = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: 'PanditJi',
      description: 'Puja booking payment',
      order_id: order.orderId,
      prefill: {
        name: customer?.name || '',
        email: customer?.email || '',
        contact: customer?.phone || '',
      },
      method: { upi: true, card: true, netbanking: true, qr: true },
      config: {
        display: {
          blocks: {
            preferred: {
              name: 'Choose payment method',
              instruments: [{ method }],
            },
          },
          sequence: ['block.preferred'],
          preferences: { show_default_blocks: true },
        },
      },
      handler: async (response) => {
        try {
          const result = await supabase.functions.invoke('verify-razorpay-payment', { body: { bookingId: booking.id, ...response, method } });
          if (result.error) return reject(result.error);
          resolve(result.data);
        } catch (verifyError) {
          reject(verifyError);
        }
      },
      modal: { ondismiss: () => reject(new Error('Payment was cancelled.')) },
      theme: { color: '#FF9933' },
    });

    checkout.open();
  });
}
