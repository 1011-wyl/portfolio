import { useEffect, useRef } from 'react';

// A ribbon of sampled waveforms, rendered only at the size of the hero.
export default function CanvasBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const draw = () => {
      const {width: w, height: h} = canvas.getBoundingClientRect();
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(w * ratio / 900, 0, 0, h * ratio / 500, 0, 0);
      const ink = ctx.createLinearGradient(0, 0, 900, 0);
      ['#497ab8','#61a4f1','#72e9ed','#719ffa','#9b8afb','#6781c8'].forEach((color,i) => ink.addColorStop(i/5,color));
      ctx.strokeStyle = ctx.fillStyle = ink;
      ctx.globalCompositeOperation = 'lighter';
      let seed = 91;
      const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 900; i++) {
        const x = random()*900, y = random()*500;
        ctx.globalAlpha = random() ** 4 * 0.65;
        ctx.fillRect(x,y,1.4,1.4);
      }
      for (let row = 0; row <= 112; row++) {
        const v = row/112;
        ctx.beginPath();
        for (let x = 0; x <= 900; x += 2) {
          const t = x / 900;
          const a = Math.exp(-((t-.52)**2)*9);
          const y = 224 + a*(116*Math.sin(t*10.6-1.2+v*2.9) + 54*Math.sin(t*15+v*5.3) + (v-.5)*127) + 16*Math.sin(t*9+v*4);
          ctx.lineTo(x,y);
          if(x%8===0 && row%2===0) {
            ctx.globalAlpha = .25+random()*.52;
            ctx.fillRect(x,y,1.45,1.45);
          }
          if(random() < .04) {
            ctx.globalAlpha = random()*.5;
            ctx.fillRect(x,y+(random()-.5)*random()*115,1.15,1.15);
          }
        }
        ctx.lineWidth = row%14 === 0 ? .95 : .58;
        ctx.globalAlpha = row%14 === 0 ? .55 : .18;
        ctx.stroke();
      }
    };
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);
  return <canvas className="sound-field" ref={ref} aria-hidden="true" />;
}
