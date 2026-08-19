import { supabase } from './supabaseClient';

const toAppBooking = (booking) => ({
  id: booking.id,
  panditId: booking.pandit_id,
  pujaId: booking.puja_id,
  date: booking.booking_date,
  time: booking.booking_time,
  status: booking.status,
  paymentStatus: booking.payment_status,
  amount: Number(booking.amount),
  location: booking.location,
  address: booking.address,
  notes: booking.notes,
  isOnline: booking.is_online,
  guestName: booking.guest_name,
  guestEmail: booking.guest_email,
  guestPhone: booking.guest_phone,
});

function buildBookingPayload({ userId, guestInfo, panditId, pujaId, date, time, amount, location, address, notes, isOnline }) {
  const payload = {
    pandit_id: String(panditId),
    puja_id: pujaId,
    booking_date: date,
    booking_time: time,
    amount,
    location,
    address: address || null,
    notes: notes || null,
    is_online: isOnline,
  };

  if (userId) {
    payload.bhakt_id = userId;
  } else if (guestInfo) {
    payload.guest_name = guestInfo.name;
    payload.guest_email = guestInfo.email;
    payload.guest_phone = guestInfo.phone;
  }

  return payload;
}

function localGuestBooking(payload, guestInfo) {
  return {
    id: `guest-${Date.now()}`,
    panditId: payload.pandit_id,
    pujaId: payload.puja_id,
    date: payload.booking_date,
    time: payload.booking_time,
    status: 'pending',
    paymentStatus: 'pending',
    amount: Number(payload.amount),
    location: payload.location,
    address: payload.address,
    notes: payload.notes,
    isOnline: payload.is_online,
    guestName: guestInfo?.name,
    guestEmail: guestInfo?.email,
    guestPhone: guestInfo?.phone,
  };
}

export async function listBookings(userId, userType) {
  const filter = userType === 'pandit' ? `pandit_id.eq.${userId}` : `bhakt_id.eq.${userId}`;
  const { data, error } = await supabase.from('bookings').select('*').or(filter).order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []).map(toAppBooking);
}

export async function createBooking({ userId, guestInfo, panditId, pujaId, date, time, amount, location, address, notes, isOnline }) {
  const payload = buildBookingPayload({ userId, guestInfo, panditId, pujaId, date, time, amount, location, address, notes, isOnline });

  try {
    const { data, error } = await supabase.from('bookings').insert(payload).select().single();
    if (error) throw error;
    return toAppBooking(data);
  } catch (error) {
    if (!userId && guestInfo) {
      console.warn('Guest booking fallback to local storage:', error.message);
      return localGuestBooking(payload, guestInfo);
    }
    throw error;
  }
}

export async function confirmPayment(bookingId, paymentMethod) {
  const { data, error } = await supabase
    .from('bookings')
    .update({ payment_status: 'paid', status: 'confirmed', payment_method: paymentMethod || null })
    .eq('id', bookingId)
    .select()
    .single();
  if (error) throw error;
  return toAppBooking(data);
}
