import React from 'react';
import FailureState from '../components/FailureState';

export default function BookingFailed({ navigation }) {
  return (
    <FailureState
      title="Booking Not Confirmed"
      message="Payment was received, but booking is still processing. We’re resolving this automatically."
      actionText="Go to Home"
      onRetry={() => navigation.replace('Home')}
    />
  );
}
