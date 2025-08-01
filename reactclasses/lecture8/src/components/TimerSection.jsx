import React, { useRef, useState, useEffect } from 'react';

function TimerSection() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const startTimer = () => {
    if (intervalRef.current !== null) return; // 이미 실행 중이면 무시
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetTimer = () => {
    stopTimer();
    setSeconds(0);
  };

  useEffect(() => {
    // side effect code가 없음

    return () => {
      // 컴포넌트 unmount 시 타이머 정리
      stopTimer();
    };
  }, []);

  return (
    <section>
      <h2>⏱ useRef로 타이머 제어</h2>
      <p>경과 시간: {seconds}초</p>
      <button onClick={startTimer}>시작</button>
      <button onClick={stopTimer} style={{ marginLeft: '10px' }}>정지</button>
      <button onClick={resetTimer} style={{ marginLeft: '10px' }}>리셋</button>
    </section>
  );
}

export default TimerSection;