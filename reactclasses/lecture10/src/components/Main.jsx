import React from 'react';
import CounterSection from './CounterSection';
import TimerComponent from './TimerComponent';
import ScrollTracker from './ScrollTracker'

function Main() {
  return (
    <main style={{ padding: '20px' }}>
      <TimerComponent /> 
      <CounterSection />
      <ScrollTracker />
    </main>
  );
}

export default Main;
