import { useState } from "react";

export const useReservation = () => {
  const [checkin, setCheckin] = useState(new Date().toISOString().split('T')[0]);
  const [checkout, setCheckout] = useState(new Date().toISOString().split('T')[0]);
  const [guests, setGuests] = useState(1);
  const [accommodation, setAccommodation] = useState('suite-jardim');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  return {
    checkin, setCheckin,
    checkout, setCheckout,
    guests, setGuests,
    accommodation, setAccommodation,
    result, setResult,
    error, setError,
  };
};