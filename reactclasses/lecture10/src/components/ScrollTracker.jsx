import {useEffect, useRef, useState} from "react";


function ScrollTracker() {
  const [y, setY] = useState(0);
  const handlerRef = useRef();

  // 최신 handler 유지
  handlerRef.current = () => {
    setY(window.scrollY);
  };

  useEffect(() => {
    const onScroll = () => handlerRef.current(); // 항상 최신 핸들러
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <div>현재 스크롤 위치: {y}</div>;
}

export default ScrollTracker