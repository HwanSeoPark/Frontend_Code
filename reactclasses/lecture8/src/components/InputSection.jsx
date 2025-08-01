import React, { useRef, useState, useEffect } from 'react';

function InputSection() {
  const inputRef = useRef(null);
  const lastValueRef = useRef('');
  const prevValueRef = useRef('');
  const [value, setValue] = useState('');

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  useEffect(() => {
    prevValueRef.current = lastValueRef.current;
    lastValueRef.current = value;
  }, [value]);

  return (
    <section>
      <h2>🧪 useRef로 입력 추적</h2>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="무언가 입력해보세요"
        style={{ padding: '10px', width: '300px' }}
      />
      <br />
      <button onClick={handleFocus} style={{ marginTop: '10px' }}>
        포커스 주기
      </button>
      <div style={{ marginTop: '20px' }}>
        <p>현재 값: {value}</p>
        <p>이전 값: {prevValueRef.current}</p>
        <p>마지막 저장된 값 (렌더링 없음): {lastValueRef.current}</p>
      </div>
    </section>
  );
}

export default InputSection;