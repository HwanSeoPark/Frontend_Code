import React from 'react';

const Main = (props) => {
  const handleClick = () => {
    props.logEvent('Click', '버튼 클릭됨');
  };

  const handleChange = (e) => {
    props.logEvent('Change', `입력값: ${e.target.value}`);
  };

  const handleMouseEnter = () => {
    props.logEvent('MouseOver', '마우스 진입');
  };

  const handleMouseLeave = () => {
    props.logEvent('MouseOut', '마우스 나감');
  };

  return (
    <main style={{ padding: '20px' }}>
      <button onClick={handleClick}>클릭</button>

      <input
        type="text"
        placeholder="입력해보세요"
        onChange={handleChange}
        style={{ display: 'block', marginTop: '10px' }}
      />

      <div
        onMouseOver={handleMouseEnter}
        onMouseOut={handleMouseLeave}
        style={{ marginTop: '10px', padding: '10px', border: '1px solid gray' }}
      >
        마우스를 올려보세요
      </div>
    </main>
  );
};

export default Main;