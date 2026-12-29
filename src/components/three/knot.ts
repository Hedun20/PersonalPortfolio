// Sweep a wire mesh around a trefoil in 3D. A moving local frame follows its tangent.
// An orthographic projection keeps the sculpture sharp even without a WebGL context.
export function drawKnot(canvas:HTMLCanvasElement, phase:{current:number}, paused:boolean) {
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  const tau=Math.PI*2;
  const path=(t:number)=>[(2+Math.cos(3*t))*Math.cos(2*t),(2+Math.cos(3*t))*Math.sin(2*t),Math.sin(3*t)*1.24];
  const count=248, sides=32;
  const points=new Float32Array(count*sides*3);
  for(let i=0;i<count;i++){
    const t=tau*i/count;
    const [x,y,z]=path(t), [a,b,c]=path(t+.0001);
    const length=Math.hypot(a-x,b-y,c-z);
    const u=(a-x)/length,v=(b-y)/length,h=(c-z)/length;
    const norm=Math.hypot(u,v), dx=-v/norm,dy=u/norm;
    for(let j=0;j<sides;j++){
      const spin=tau*j/sides+2*t;
      const r=.71+.095*Math.sin(6*t);
      const k=(i*sides+j)*3;
      points[k]=x+r*(dx*Math.cos(spin)-h*dy*Math.sin(spin));
      points[k+1]=y+r*(dy*Math.cos(spin)+h*dx*Math.sin(spin));
      points[k+2]=z+r*norm*Math.sin(spin);
    }
  }
  const pos=new Float32Array(points.length);
  const order=Array.from({length:count},(_,i)=>i);
  const bands=new Float32Array(count);
  let hover=0,tilt=0,prev=0,raf=0,onScreen=false;
  function paint() {
    if(!ctx) return;
    const w=canvas.width, pixel=w/640;
    const a=phase.current*.23+.48, b=.46*Math.sin(phase.current*.47+.4)+tilt;
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    const scale=w/8.04;
    ctx.clearRect(0,0,w,w);
    for(let i=0;i<count;i++){
      let total=0;
      for(let j=0;j<sides;j++){
        const k=(i*sides+j)*3;
        const x=points[k],y=points[k+1]*cb-points[k+2]*sb,z=points[k+1]*sb+points[k+2]*cb;
        pos[k]=w*.5+(ca*x-sa*y)*scale;
        pos[k+1]=w*.5+(sa*x+ca*y)*scale;
        pos[k+2]=z; total+=z;
      }
      bands[i]=total/sides;
    }
    order.sort((x,y)=>bands[x]-bands[y]);
    ctx.lineWidth=pixel*.84;
    for(const i of order){
      const k=i*sides*3, n=(i+1)%count*sides*3;
      const hue=193+36*(1+Math.cos(i*tau/count+.4));
      const lit=(bands[i]+2.5)/5;
      ctx.beginPath();
      for(let j=0;j<sides;j++){
        const a=k+j*3;
        ctx.lineTo(pos[a],pos[a+1]);
      }
      ctx.closePath();
      ctx.fillStyle='rgba(4,12,30,0.12)';ctx.fill();
      ctx.strokeStyle='hsla('+hue+',100%,'+(52+lit*25)+'%,'+(.35+.54*lit)+')';
      ctx.stroke();
      ctx.beginPath();
      for(let j=0;j<sides;j+=2){
        const a=k+j*3,b=n+j*3;
        ctx.moveTo(pos[a],pos[a+1]);ctx.lineTo(pos[b],pos[b+1]);
      }
      ctx.strokeStyle='hsla('+hue+',100%,75%,.38)';ctx.stroke();
      if(i%4===0){
        ctx.fillStyle='hsla('+hue+',100%,85%,.9)';
        for(let j=0;j<sides;j+=8){
          const a=k+j*3;
          if(pos[a+2]>=bands[i])ctx.fillRect(pos[a]-pixel,pos[a+1]-pixel,pixel*2.7,pixel*2.7);
        }
      }
    }
  }
  const resize=()=>{canvas.width=canvas.height=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));paint()};
  const move=(e:PointerEvent)=>{hover=(e.offsetY/canvas.clientHeight-.5)*.8};
  const leave=()=>{hover=0};
  const tick=(now:number)=>{
    if(!onScreen || paused || document.hidden)return;
    if(now-prev>42){
      phase.current+=Math.min(.08,(now-prev)/1000);
      prev=now;tilt+=(hover-tilt)*.08;paint();
    }
    raf=requestAnimationFrame(tick);
  };
  const sync=()=>{cancelAnimationFrame(raf);if(!paused&&onScreen&&!document.hidden)raf=requestAnimationFrame(tick)};
  const visibility=new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;sync()});
  const size=new ResizeObserver(resize);size.observe(canvas);visibility.observe(canvas);
  document.addEventListener('visibilitychange',sync);
  canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerleave',leave);
  resize();
  return ()=>{size.disconnect();visibility.disconnect();cancelAnimationFrame(raf);
    canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerleave',leave);
    document.removeEventListener('visibilitychange',sync)};
}
