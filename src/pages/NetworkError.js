import React from 'react';
import FailureState from '../components/FailureState';

export default function NetworkError({ navigation }) {
  return (
    <FailureState
      title="No Internet Connection"
      message="Please check your network and try again."
      onRetry={() => navigation.goBack()}
    />
  );
}
