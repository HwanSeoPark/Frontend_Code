import React from 'react';
import InputSection from './InputSection';
import TimerSection from './TimerSection';

function Main() {
  return (
    <main style={{ padding: '20px' }}>
      <InputSection />
      <hr style={{ margin: '40px 0' }} />
      <TimerSection />
    </main>
  );
}

export default Main;