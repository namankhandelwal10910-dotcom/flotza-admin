import { useLayoutEffect, useRef } from 'react';

// Long-lived map listeners and cleanup handlers need the latest committed values.
export default function useLatest(value) {
  const ref = useRef(value);
  useLayoutEffect(() => { ref.current = value; }, [value]);
  return ref;
}
