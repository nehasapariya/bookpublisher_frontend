import { useEffect, useRef } from 'react';

export default function useEChart(option, deps = []) {
  const ref = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    let cancelled = false;

    import('echarts').then((echarts) => {
      if (cancelled || !ref.current) return;
      chartRef.current = echarts.init(ref.current, 'dark');
      chartRef.current.setOption(option);

      const ro = new ResizeObserver(() => chartRef.current?.resize());
      ro.observe(ref.current);
    });

    return () => {
      cancelled = true;
      chartRef.current?.dispose();
    };
  }, deps); // eslint-disable-line

  return ref;
}
